import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';

export async function POST(req: NextRequest) {
  try {
    const { node, topic, learner_profile, dsl_version, agent_version } = await req.json();

    if (!node) {
      return NextResponse.json(
        { error: 'Node data is required' },
        { status: 400 }
      );
    }

    const eduflowServiceUrl = process.env.EDUFLOW_SERVICE_URL || 'http://localhost:8000';

    console.log('🔄 Regenerating node via /v2/regen-node:', node.node_id, node.step_title);

    const regenBody = {
      node_id: node.node_id,
      step_title: node.step_title || node.title || node.node_id,
      operator_subtype: node.operator_subtype || node.node_type || 'instantiation',
      topic: topic || node.knowledge_point || node.step_title || '',
      topic_context: '',
      ...(learner_profile ? { learner_profile } : { learner_preset: 'undergrad_cs' }),
    };

    const response = await fetch(`${eduflowServiceUrl}/v2/regen-node`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(regenBody),
      signal: AbortSignal.timeout(600000)
    });

    console.log('📡 Regen response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Regen error:', response.status, errorText);
      return NextResponse.json(
        { error: 'Failed to generate HTML component', details: errorText },
        { status: response.status }
      );
    }

    const result = await response.json();
    if (!result.success) {
      return NextResponse.json(
        { error: result.error || '生成失败' },
        { status: 500 }
      );
    }

    const htmlContent: string = result.html_content || '';

    // 保存HTML到数据库
    try {
      console.log(`💾 准备保存HTML到数据库...`);
      console.log(`   - Lesson ID: ${node.lesson_id}`);
      console.log(`   - Node ID: ${node.node_id}`);
      console.log(`   - HTML长度: ${htmlContent.length} 字符`);
      
      const saveResult = await (prisma as any).nodeHtml.upsert({
        where: {
          lessonId_nodeId: {
            lessonId: node.lesson_id,
            nodeId: node.node_id
          }
        },
        update: {
          htmlContent: htmlContent
        },
        create: {
          lessonId: node.lesson_id,
          nodeId: node.node_id,
          htmlContent: htmlContent
        }
      });
      
      console.log(`✅ HTML已成功保存到数据库!`);
      console.log(`   - 保存记录ID: ${saveResult.id}`);
      console.log(`   - Lesson ID: ${saveResult.lessonId}`);
      console.log(`   - Node ID: ${saveResult.nodeId}`);
    } catch (dbError: any) {
      console.error('❌ 数据库保存失败！');
      console.error(`   - 错误类型: ${dbError.name}`);
      console.error(`   - 错误信息: ${dbError.message}`);
      console.error(`   - Lesson ID: ${node.lesson_id}`);
      console.error(`   - Node ID: ${node.node_id}`);
      console.error(`   - 完整错误:`, dbError);
      // 不中断流程，即使数据库保存失败也返回HTML
    }

    return NextResponse.json({
      success: true,
      html: htmlContent,
      node_id: node.node_id
    });

  } catch (error: any) {
    console.error('💥 HTML generation exception:', error.message);
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}
