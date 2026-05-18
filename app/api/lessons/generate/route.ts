import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { EduFlowAgentService } from '@/lib/services/eduflow-agent.service';
import { generateRequestSchema } from '@/lib/utils/validation';

export async function POST(req: NextRequest) {
  try {
    // TODO: 添加认证检查
    const mockUserId = '00000000-0000-0000-0000-000000000001'; // 临时mock用户ID
    const mockUserNickname = '测试用户';

    // 验证请求体
    const body = await req.json();
    const validatedData = generateRequestSchema.parse(body);

    // 记录生成日志（数据库可选）
    const startTime = Date.now();
    let log: any = null;
    try {
      log = await prisma.generationLog.create({
        data: {
          userId: mockUserId,
          inputParams: JSON.stringify(validatedData), // JSON序列化
          status: 'processing'
        }
      });
    } catch (dbError) {
      console.warn('Database not configured, running in dev mode:', dbError);
    }

    // 调用EduFlow Agent
    const agentService = new EduFlowAgentService();
    const result = await agentService.generateLesson({
      title: validatedData.title,
      description: validatedData.description,
      learnerProfile: validatedData.learner_profile as any,
      nodeCount: validatedData.settings.node_count,
      durationMinutes: validatedData.settings.duration_minutes
    });

    if (!result.success) {
      if (log) {
        try {
          await prisma.generationLog.update({
            where: { id: log.id },
            data: {
              status: 'failed',
              errorMessage: result.error
            }
          });
        } catch (e) {
          console.warn('Failed to update log:', e);
        }
      }
      return NextResponse.json(
        { error: 'Generation failed', message: result.error },
        { status: 500 }
      );
    }

    const duration = Math.floor((Date.now() - startTime) / 1000);

    // 保存教案（数据库可选）
    let lessonId = `temp-${Date.now()}`;
    let createdAt = new Date().toISOString();
    
    try {
      const lesson = await prisma.lessonPlan.create({
        data: {
          title: validatedData.title,
          description: validatedData.description,
          subjectTags: validatedData.subject_tags.join(','), // 数组转逗号分隔字符串
          creatorId: mockUserId,
          creatorNickname: mockUserNickname,
          learnerProfile: JSON.stringify(validatedData.learner_profile), // JSON序列化
          nodeCount: validatedData.settings.node_count,
          durationMinutes: validatedData.settings.duration_minutes,
          teachingStyle: validatedData.settings.teaching_style,
          eduflowSpec: JSON.stringify(result.eduflow_spec) // JSON序列化
        }
      });
      lessonId = lesson.id;
      createdAt = lesson.createdAt.toISOString();

      // 更新日志
      if (log) {
        await prisma.generationLog.update({
          where: { id: log.id },
          data: {
            lessonId: lesson.id,
            generationDurationSecs: duration,
            llmModel: result.generation_metrics?.model_used,
            promptTokens: result.generation_metrics?.tokens_used,
            status: 'success'
          }
        });
      }
    } catch (dbError) {
      console.warn('Database not available, returning temporary result:', dbError);
      // 在开发模式下，即使数据库失败也返回成功
    }

    return NextResponse.json({
      lesson_id: lessonId,
      eduflow_spec: result.eduflow_spec,
      generation_metrics: {
        duration_seconds: duration,
        model_used: result.generation_metrics?.model_used,
        tokens_used: result.generation_metrics?.tokens_used
      },
      created_at: createdAt
    });

  } catch (error: any) {
    console.error('Generation error:', error);
    
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}
