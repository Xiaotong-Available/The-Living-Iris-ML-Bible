import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';

/**
 * 为指定教案批量生成所有节点的HTML组件
 * POST /api/lessons/[id]/generate-all-html
 */
export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const lessonId = params.id;

    // 获取教案
    const lesson = await prisma.lessonPlan.findUnique({
      where: { id: lessonId }
    });

    if (!lesson) {
      return NextResponse.json(
        { error: 'Lesson not found' },
        { status: 404 }
      );
    }

    // 解析eduflowSpec
    let eduflowSpec;
    try {
      eduflowSpec = JSON.parse(lesson.eduflowSpec);
    } catch (e) {
      return NextResponse.json(
        { error: 'Invalid eduflowSpec format' },
        { status: 400 }
      );
    }

    const nodes = eduflowSpec.nodes || [];
    if (nodes.length === 0) {
      return NextResponse.json(
        { error: 'No nodes found in lesson' },
        { status: 400 }
      );
    }

    console.log(`🎨 开始为教案 ${lessonId} 批量生成HTML组件，共 ${nodes.length} 个节点`);

    const eduflowServiceUrl = process.env.EDUFLOW_SERVICE_URL || 'http://localhost:8000';
    const results: Array<{
      nodeId: string;
      title: string;
      success: boolean;
      duration?: number;
      error?: string;
    }> = [];
    let successCount = 0;
    let errorCount = 0;

    // 顺序生成每个节点的HTML
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      const nodeWithLessonId = { ...node, lesson_id: lessonId };

      console.log(`🎨 生成节点 ${i + 1}/${nodes.length}: ${node.node_id} - ${node.title}`);

      try {
        const startTime = Date.now();

        // 调用HTML生成服务
        const response = await fetch(`${eduflowServiceUrl}/node_html`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-DSL-Version': 'v2',
            'X-Agent-Version': 'v2'
          },
          body: JSON.stringify(nodeWithLessonId),
          signal: AbortSignal.timeout(600000) // 10分钟超时
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`HTTP ${response.status}: ${errorText}`);
        }

        const responseText = await response.text();
        let htmlContent: string;

        // 尝试解析JSON
        try {
          const result = JSON.parse(responseText);
          htmlContent = result.html || responseText;
        } catch {
          htmlContent = responseText;
        }

        // 保存HTML到数据库
        await (prisma as any).nodeHtml.upsert({
          where: {
            lessonId_nodeId: {
              lessonId: lessonId,
              nodeId: node.node_id
            }
          },
          update: {
            htmlContent: htmlContent
          },
          create: {
            lessonId: lessonId,
            nodeId: node.node_id,
            htmlContent: htmlContent
          }
        });

        const duration = (Date.now() - startTime) / 1000;
        console.log(`✅ 节点 ${node.node_id} 生成成功，耗时: ${duration.toFixed(1)}秒`);

        successCount++;
        results.push({
          nodeId: node.node_id,
          title: node.title,
          success: true,
          duration: duration
        });

        // 每个节点之间延迟3秒，避免API限流
        if (i < nodes.length - 1) {
          console.log('⏱️ 等待3秒...');
          await new Promise(resolve => setTimeout(resolve, 3000));
        }

      } catch (error: any) {
        console.error(`❌ 节点 ${node.node_id} 生成失败:`, error.message);
        errorCount++;
        results.push({
          nodeId: node.node_id,
          title: node.title,
          success: false,
          error: error.message
        });
      }
    }

    const totalDuration = results.reduce((sum, r) => sum + (r.duration || 0), 0);

    console.log(`🎉 HTML组件批量生成完成！成功: ${successCount}/${nodes.length}, 失败: ${errorCount}`);

    return NextResponse.json({
      success: true,
      lessonId,
      totalNodes: nodes.length,
      successCount,
      errorCount,
      totalDuration: totalDuration.toFixed(1),
      results
    });

  } catch (error: any) {
    console.error('💥 批量HTML生成异常:', error.message);
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}
