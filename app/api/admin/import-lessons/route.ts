import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import * as fs from 'fs';
import * as path from 'path';

interface MetaJson {
  topic: string;
  lesson_title: string;
  teaching_rationale: string;
  learner_profile: any;
  created_at: string;
  summary: Array<{
    step: number;
    step_title: string;
    operator_subtype: string;
    teaching_intent: string;
    interaction_pattern: string;
    html_path: string | null;
    ir_path: string | null;
    html_status: string;
  }>;
}

export async function POST(req: NextRequest) {
  try {
    const libraryPath = path.join(process.cwd(), 'EduFlow', 'teaching_outputs', 'lesson_library');

    if (!fs.existsSync(libraryPath)) {
      return NextResponse.json(
        { error: '教案库路径不存在' },
        { status: 404 }
      );
    }

    const items = fs.readdirSync(libraryPath);
    const results: Array<{ id: string; status: string; title?: string; reason?: string }> = [];

    for (const item of items) {
      const itemPath = path.join(libraryPath, item);
      const stat = fs.statSync(itemPath);

      if (!stat.isDirectory() || item.startsWith('.')) {
        continue;
      }

      const metaPath = path.join(itemPath, 'meta.json');
      if (!fs.existsSync(metaPath)) {
        results.push({ id: item, status: 'skipped', reason: '缺少meta.json' });
        continue;
      }

      try {
        const meta: MetaJson = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));

        const eduflowSpec = {
          version: '2.0',
          nodes: meta.summary.map((step, idx) => ({
            node_id: `node_${step.step || idx + 1}`,
            step: step.step || idx + 1,
            title: step.step_title || '',
            operator: step.operator_subtype || '',
            teaching_intent: step.teaching_intent || '',
            interaction_pattern: step.interaction_pattern || '',
            html_path: step.html_path || null,
            ir_path: step.ir_path || null,
            status: step.html_status || 'pending'
          }))
        };

        // 获取或创建默认用户
        let defaultUser = await prisma.user.findFirst({
          where: { email: 'eduflow@system.ai' }
        });

        if (!defaultUser) {
          defaultUser = await prisma.user.create({
            data: {
              email: 'eduflow@system.ai',
              nickname: 'EduFlow Generator',
              role: 'teacher'
            }
          });
        }

        const lessonData = {
          id: item,
          title: meta.lesson_title || meta.topic || '未命名教案',
          description: meta.teaching_rationale || '',
          subjectTags: '机器学习,深度学习',  // 逗号分隔字符串
          creatorId: defaultUser.id,
          creatorNickname: 'EduFlow Generator',
          learnerProfile: JSON.stringify(meta.learner_profile || {}),  // JSON字符串
          nodeCount: eduflowSpec.nodes.length,
          durationMinutes: eduflowSpec.nodes.length * 15,
          teachingStyle: meta.learner_profile?.learning_style || 'formula',
          eduflowSpec: JSON.stringify(eduflowSpec),  // JSON字符串
          ratingAvg: 0,
          ratingCount: 0,
          viewCount: 0,
          createdAt: new Date(meta.created_at || Date.now()),
          updatedAt: new Date()
        };

        await prisma.lessonPlan.upsert({
          where: { id: item },
          update: {
            title: lessonData.title,
            description: lessonData.description,
            subjectTags: lessonData.subjectTags,
            learnerProfile: lessonData.learnerProfile,
            nodeCount: lessonData.nodeCount,
            durationMinutes: lessonData.durationMinutes,
            teachingStyle: lessonData.teachingStyle,
            eduflowSpec: lessonData.eduflowSpec,
            updatedAt: lessonData.updatedAt
          },
          create: lessonData
        });

        results.push({ id: item, status: 'success', title: lessonData.title });
      } catch (error: any) {
        results.push({ id: item, status: 'error', reason: error.message });
      }
    }

    const successCount = results.filter(r => r.status === 'success').length;

    return NextResponse.json({
      message: `导入完成！成功: ${successCount}/${results.length}`,
      results
    });

  } catch (error: any) {
    console.error('Import error:', error);
    return NextResponse.json(
      { error: '导入失败', message: error.message },
      { status: 500 }
    );
  }
}
