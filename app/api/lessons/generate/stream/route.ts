import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db/prisma';
import { EduFlowAgentService } from '@/lib/services/eduflow-agent.service';
import { generateRequestSchema } from '@/lib/utils/validation';

// 强制使用Node.js runtime以避免undici的5分钟超时限制
export const runtime = 'nodejs';
export const maxDuration = 7200; 

export async function POST(req: NextRequest) {
  const encoder = new TextEncoder();
  
  const stream = new ReadableStream({
    async start(controller) {
      try {
        // 发送进度更新的辅助函数
        const sendProgress = (step: string, progress: number, message: string) => {
          const data = JSON.stringify({ step, progress, message });
          controller.enqueue(encoder.encode(`data: ${data}\n\n`));
        };

        // 1. 解析和验证请求
        sendProgress('validation', 10, '正在验证输入参数...');
        const body = await req.json();
        console.log('📥 收到的请求 body:', JSON.stringify(body, null, 2));
        
        let validatedData;
        try {
          validatedData = generateRequestSchema.parse(body);
          console.log('✅ 验证通过');
        } catch (validationError: any) {
          console.error('❌ 验证失败:', validationError);
          if (validationError.errors) {
            console.error('具体错误:', JSON.stringify(validationError.errors, null, 2));
          }
          const errorMsg = validationError.errors 
            ? validationError.errors.map((e: any) => `${e.path.join('.')}: ${e.message}`).join(', ')
            : '输入参数格式不正确';
          sendProgress('error', 0, `验证失败: ${errorMsg}`);
          controller.close();
          return;
        }

        // 本地部署模式，无需用户验证
        const currentUserNickname: string = '本地用户';
        
        // 2. 记录生成日志（可选，仅在数据库配置时）
        sendProgress('init', 20, '正在初始化生成任务...');
        const startTime = Date.now();

        // 3. 调用高质量 E2E Generator (使用 IR + Compiler 架构)
        sendProgress('planning', 30, '正在规划教学算子序列...');
        
        const eduflowServiceUrl = process.env.EDUFLOW_SERVICE_URL || 'http://localhost:8000';
        
        // 将前端新学情参数映射到后端 LearnerProfile 字段
        const lp = validatedData.learner_profile;
        const educationLevelMap: Record<string, string> = {
          primary: 'primary_school',
          middle_school: 'middle_school',
          high_school: 'high_school',
          undergraduate: 'undergraduate',
          graduate: 'graduate',
        };
        const backendLearnerProfile = {
          difficulty: educationLevelMap[lp.education_level] || 'undergraduate',
          major: lp.major || '',
          learning_style: '',
        };

        // 构建 E2E 生成请求
        const e2eRequest = {
          topic: validatedData.title,
          topic_context: validatedData.description || `${validatedData.title}的系统教学设计`,
          learner_profile: backendLearnerProfile,
          use_planner: true,
          operator_contexts: {},
          save_to_library: true
        };
        
        console.log('🚀 调用高质量生成器:', `${eduflowServiceUrl}/v2/generate`);
        console.log('📦 请求参数:', JSON.stringify(e2eRequest, null, 2));
        
        sendProgress('generating_ir', 45, '🎨 正在生成教案内容，这可能需要5-15分钟，请耐心等待...');
        
        // 启动心跳机制，防止SSE连接超时
        let heartbeatCount = 0;
        let heartbeatInterval: NodeJS.Timeout | null = null;
        heartbeatInterval = setInterval(() => {
          heartbeatCount++;
          const elapsed = Math.floor(heartbeatCount * 30); // 每30秒
          const minutes = Math.floor(elapsed / 60);
          const seconds = elapsed % 60;
          const timeStr = minutes > 0 ? `${minutes}分${seconds}秒` : `${seconds}秒`;
          sendProgress('generating_ir', 45 + Math.min(heartbeatCount * 2, 40), `🎨 仍在生成中... 已耗时 ${timeStr}`);
        }, 30000); // 每30秒发送一次心跳
        
        let e2eResponse;
        let e2eResult;
        let savedLessonId: string | null = null;
        let savedCreatedAt: string | null = null;
        
        try {
          // 使用流式端点，逐步推送DSL和HTML
          e2eResponse = await fetch(`${eduflowServiceUrl}/v2/generate/stream`, {
            method: 'POST',
            headers: { 
              'Content-Type': 'application/json',
              'Connection': 'keep-alive'
            },
            body: JSON.stringify(e2eRequest),
            signal: AbortSignal.timeout(7200000) // 90分钟超时（10节点×6-7分钟+限频延迟，留余量）
          });
          
          if (!e2eResponse.ok) {
            const errorText = await e2eResponse.text();
            console.error('❌ E2E Generator 错误:', e2eResponse.status, errorText);
            if (heartbeatInterval) clearInterval(heartbeatInterval);
            sendProgress('error', 0, `高质量生成器调用失败: ${e2eResponse.status}`);
            controller.close();
            return;
          }
          
          // 处理流式响应
          const reader = e2eResponse.body?.getReader();
          if (!reader) {
            throw new Error('无法读取响应流');
          }
          
          const decoder = new TextDecoder();
          let buffer = '';
          let dslData: any = null;
          const htmlNodes: Map<string, any> = new Map();
          
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            
            buffer += decoder.decode(value, { stream: true });
            // 按 SSE 事件边界 \n\n 分割，防止大事件被 TCP 分片导致 JSON.parse 失败
            const events = buffer.split('\n\n');
            buffer = events.pop() || '';
            
            for (const rawEvent of events) {
              const line = rawEvent.trim();
              if (!line.startsWith('data: ')) continue;
              
              try {
                const event = JSON.parse(line.slice(6));
                
                if (event.event === 'planning') {
                  sendProgress('planning', 20, '🎯 正在规划教学序列...');
                }
                else if (event.event === 'dsl_ready') {
                  // DSL骨架生成完成
                  if (heartbeatInterval) {
                    clearInterval(heartbeatInterval);
                    heartbeatInterval = null;
                  }
                  dslData = event.data;
                  console.log('✅ DSL骨架:', dslData);
                  // 直接推送带data字段的事件给前端
                  const dslEvent = JSON.stringify({
                    step: 'dsl_ready',
                    progress: 30,
                    message: `📋 教案结构已生成（${dslData.total_steps}个节点）`,
                    data: dslData
                  });
                  controller.enqueue(encoder.encode(`data: ${dslEvent}\n\n`));
                }
                else if (event.event === 'node_generating') {
                  const { step, total, step_title } = event.data;
                  const progress = 30 + Math.floor((step / total) * 50);
                  // 推送带data字段的事件
                  const nodeGenEvent = JSON.stringify({
                    step: 'node_generating',
                    progress,
                    message: `🔄 正在生成节点 ${step}/${total}: ${step_title}`,
                    data: event.data
                  });
                  controller.enqueue(encoder.encode(`data: ${nodeGenEvent}\n\n`));
                }
                else if (event.event === 'node_html_ready') {
                  // 单个节点HTML生成完成——不再通过SSE发送html_content（避免100KB+大payload导致TCP背压卡死）
                  // 前端通过 html_url 从后端静态文件服务加载
                  const nodeData = event.data;
                  htmlNodes.set(nodeData.node_id, nodeData);
                  const progress = 30 + Math.floor((nodeData.step / (dslData?.total_steps || 1)) * 50);
                  // 构建前端可访问的 html_url（通过 Next.js rewrite 代理，避免跨域）
                  // 后端发送 /lessons/xxx/file.html → 前端访问 /eduflow-api/lessons/xxx/file.html
                  const fullHtmlUrl = nodeData.html_url
                    ? `/eduflow-api${nodeData.html_url}`
                    : undefined;
                  const nodeUpdateData = JSON.stringify({
                    step: 'node_html_update',
                    progress,
                    data: {
                      ...nodeData,
                      html_url: fullHtmlUrl,
                      section_events: undefined,  // 减小 payload
                    }
                  });
                  controller.enqueue(encoder.encode(`data: ${nodeUpdateData}\n\n`));
                }
                else if (event.event === 'think_log') {
                  const thinkEvt = JSON.stringify({
                    step: 'think_log',
                    progress: 0,
                    data: event.data
                  });
                  controller.enqueue(encoder.encode(`data: ${thinkEvt}\n\n`));
                }
                else if (event.event === 'node_section_progress') {
                  // 实时转发 section 进度给前端
                  const secEvt = JSON.stringify({
                    step: 'node_section_progress',
                    progress: 0,
                    data: event.data
                  });
                  controller.enqueue(encoder.encode(`data: ${secEvt}\n\n`));
                }
                else if (event.event === 'heartbeat') {
                  // 后端心跳：仅消费即可（重置 undici body timeout），不转发给前端
                }
                else if (event.event === 'node_error') {
                  console.error('❌ 节点生成失败:', event.data);
                  // 转发给前端，让 UI 显示失败状态而非永远卡在"生成中"
                  const nodeErrEvt = JSON.stringify({
                    step: 'node_error',
                    progress: 0,
                    data: event.data
                  });
                  controller.enqueue(encoder.encode(`data: ${nodeErrEvt}\n\n`));
                }
                else if (event.event === 'all_complete') {
                  e2eResult = event.data;
                  console.log('🎉 所有节点生成完成，立即保存到数据库');
                  
                  // 立即保存数据库（防止连接断开导致数据丢失）
                  if (e2eResult && e2eResult.success && dslData) {
                    try {
                      const subjectTagsStr = Array.isArray(validatedData.subject_tags) 
                        ? validatedData.subject_tags.join(',') 
                        : String(validatedData.subject_tags);
                      const learnerProfileStr = typeof validatedData.learner_profile === 'string'
                        ? validatedData.learner_profile
                        : JSON.stringify(validatedData.learner_profile);
                      
                      const nodes = e2eResult.results.map((item: any, index: number) => ({
                        node_id: `N${String(index + 1).padStart(2, '0')}`,
                        node_type: item.operator_subtype,
                        title: item.step_title || item.operator_subtype,
                        html_status: item.html_status,
                        html_size: item.html_size || 0
                      }));
                      
                      const eduflowSpecStr = JSON.stringify({
                        lesson_id: `E2E-${Date.now()}`,
                        lesson_title: e2eResult.lesson_title,
                        teaching_rationale: e2eResult.teaching_rationale,
                        output_dir: e2eResult.output_dir,
                        composition_html_url: e2eResult.composition_html_url,
                        results: e2eResult.results,
                        nodes: nodes
                      });

                      console.log('📝 准备保存教案到数据库...');
                      const lesson = await prisma.lessonPlan.create({
                        data: {
                          title: validatedData.title,
                          description: validatedData.description,
                          subjectTags: subjectTagsStr,
                          creatorId: 'local-user',
                          creatorNickname: currentUserNickname,
                          learnerProfile: learnerProfileStr,
                          nodeCount: validatedData.settings.node_count,
                          durationMinutes: validatedData.settings.duration_minutes,
                          teachingStyle: validatedData.settings.teaching_style,
                          eduflowSpec: eduflowSpecStr
                        }
                      });
                      savedLessonId = lesson.id;
                      savedCreatedAt = lesson.createdAt.toISOString();
                      console.log('✅ 教案已保存到数据库:', lesson.id, lesson.title);

                      // 保存节点HTML
                      let savedNodeCount = 0;
                      for (let i = 0; i < e2eResult.results.length; i++) {
                        const nodeResult = e2eResult.results[i];
                        const nodeId = `N${String(i + 1).padStart(2, '0')}`;
                        if (nodeResult.html_status === 'ok' && nodeResult.html_url) {
                          try {
                            const htmlUrl = `${eduflowServiceUrl}${nodeResult.html_url}`;
                            const htmlResp = await fetch(htmlUrl, { signal: AbortSignal.timeout(30000) });
                            if (htmlResp.ok) {
                              const htmlContent = await htmlResp.text();
                              await prisma.nodeHtml.create({
                                data: { lessonId: lesson.id, nodeId, htmlContent }
                              });
                              savedNodeCount++;
                              console.log(`  ✅ 已保存节点 ${nodeId} HTML (${htmlContent.length}字节)`);
                            }
                          } catch (nodeError) {
                            console.error(`  ❌ 保存节点 ${nodeId} 失败:`, nodeError);
                          }
                        }
                      }
                      console.log(`✅ 共保存 ${savedNodeCount}/${e2eResult.results.length} 个节点HTML`);
                    } catch (dbError) {
                      console.error('❌ 数据库保存失败:', dbError);
                      // 向前端发送错误通知，不要静默失败
                      const errEvt = JSON.stringify({
                        step: 'error',
                        progress: 0,
                        message: `数据库保存失败: ${dbError instanceof Error ? dbError.message : String(dbError)}`
                      });
                      controller.enqueue(encoder.encode(`data: ${errEvt}\n\n`));
                    }
                  }
                }
                else if (event.event === 'error') {
                  throw new Error(event.message || '生成失败');
                }
              } catch (parseError) {
                console.warn('解析SSE事件失败:', parseError);
              }
            }
          }
          
          if (!e2eResult || !dslData) {
            throw new Error('未收到完整的生成结果');
          }
        } catch (fetchError: any) {
          // 确保清除心跳
          if (heartbeatInterval) {
            clearInterval(heartbeatInterval);
            heartbeatInterval = null;
            console.log('⚠️ Heartbeat 已停止（错误）');
          }
          throw fetchError;
        }
        
        console.log('✅ E2E Generator 成功');
        console.log(`  - IR 成功: ${e2eResult.ir_success}/${e2eResult.total_steps}`);
        console.log(`  - HTML 成功: ${e2eResult.html_success}/${e2eResult.total_steps}`);
        console.log(`  - 输出目录: ${e2eResult.output_dir}`);
        
        if (!e2eResult.success) {
          sendProgress('error', 0, `生成失败: ${e2eResult.error || '未知错误'}`);
          controller.close();
          return;
        }
        
        // 转换为前端期望的格式 - 从results构建nodes数组
        const nodes = e2eResult.results.map((item: any, index: number) => ({
          node_id: `N${String(index + 1).padStart(2, '0')}`,  // N01, N02, ...
          node_type: item.operator_subtype,
          title: item.step_title || item.operator_subtype,
          teaching_intent: item.teaching_intent || '',
          knowledge_point: e2eResult.topic,
          difficulty_level: 'core',
          interaction_pattern: item.interaction_pattern || 'static',
          operator_type: item.operator_type || 'content',
          html_status: item.html_status,
          html_size: item.html_size || 0
        }));
        
        const result = {
          success: true,
          eduflow_spec: {
            lesson_id: `E2E-${Date.now()}`,
            lesson_title: e2eResult.lesson_title,
            teaching_rationale: e2eResult.teaching_rationale,
            output_dir: e2eResult.output_dir,
            composition_html_url: e2eResult.composition_html_url,
            results: e2eResult.results,
            nodes: nodes  // 从results构建的节点数组
          },
          generation_metrics: {
            model_used: 'glm-4',
            ir_success: e2eResult.ir_success,
            html_success: e2eResult.html_success,
            total_steps: e2eResult.total_steps,
            tokens_used: 0 // E2E 生成器未返回 token 计数
          }
        };

        sendProgress('processing', 75, '正在处理生成结果...');
        const duration = Math.floor((Date.now() - startTime) / 1000);

        // 4. 验证教案已保存（在all_complete事件中）
        if (!savedLessonId) {
          throw new Error('教案保存失败：未在流式处理中成功保存到数据库');
        }
        
        const lessonId = savedLessonId;
        const createdAt = savedCreatedAt || new Date().toISOString();
        
        console.log('ℹ️  教案和节点HTML已在all_complete事件中保存:', savedLessonId);
        
        // 本地部署模式，不记录生成日志

        // 5. 发送完成消息
        sendProgress('complete', 100, '✅ 教案生成完成！');
        console.log('🎉 教案生成流程完成，准备发送最终数据...');
        
        const finalData = JSON.stringify({
          step: 'done',
          progress: 100,
          data: {
            lesson_id: lessonId,
            eduflow_spec: result.eduflow_spec,
            generation_metrics: {
              duration_seconds: duration,
              model_used: result.generation_metrics?.model_used || 'glm-4',
              tokens_used: result.generation_metrics?.tokens_used || 0,
              ir_success: result.generation_metrics?.ir_success,
              html_success: result.generation_metrics?.html_success,
              total_steps: result.generation_metrics?.total_steps
            },
            composition_html_url: result.eduflow_spec?.composition_html_url,
            output_dir: result.eduflow_spec?.output_dir,
            created_at: createdAt
          }
        });
        controller.enqueue(encoder.encode(`data: ${finalData}\n\n`));
        console.log('✅ 最终数据已发送，关闭 SSE 连接');
        controller.close();

      } catch (error: any) {
        console.error('Generation error:', error);
        const errorData = JSON.stringify({
          step: 'error',
          progress: 0,
          message: error.message || '生成过程中发生错误'
        });
        controller.enqueue(encoder.encode(`data: ${errorData}\n\n`));
        controller.close();
      }
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no',
      'Transfer-Encoding': 'chunked',
    },
  });
}
