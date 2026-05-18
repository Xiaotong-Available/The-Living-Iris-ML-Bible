/**
 * 将 EduFlow/teaching_outputs/lesson_library 中的教案导入到数据库
 */
import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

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

async function importLesson(lessonPath: string, lessonId: string) {
  const metaPath = path.join(lessonPath, 'meta.json');
  
  if (!fs.existsSync(metaPath)) {
    console.log(`⚠️  跳过 ${lessonId}: 缺少 meta.json`);
    return;
  }

  const meta: MetaJson = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));

  // 构建 EduFlow DSL 规范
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

  const lessonData = {
    id: lessonId,
    title: meta.lesson_title || meta.topic || '未命名教案',
    description: meta.teaching_rationale || '',
    subjectTags: ['机器学习', '深度学习'],
    creatorNickname: 'EduFlow Generator',
    learnerProfile: meta.learner_profile || {},
    nodeCount: eduflowSpec.nodes.length,
    durationMinutes: eduflowSpec.nodes.length * 15,
    teachingStyle: meta.learner_profile?.learning_style || 'formula',
    eduflowSpec: eduflowSpec,
    ratingAvg: 0,
    ratingCount: 0,
    viewCount: 0,
    createdAt: new Date(meta.created_at || Date.now()),
    updatedAt: new Date()
  };

  try {
    await prisma.lessonPlan.upsert({
      where: { id: lessonId },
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

    console.log(`✅ 导入成功: ${lessonData.title}`);
  } catch (error: any) {
    console.error(`❌ 导入失败 ${lessonId}:`, error.message);
  }
}

async function main() {
  const libraryPath = path.join(__dirname, '..', 'EduFlow', 'teaching_outputs', 'lesson_library');

  if (!fs.existsSync(libraryPath)) {
    console.error(`❌ 教案库路径不存在: ${libraryPath}`);
    process.exit(1);
  }

  console.log(`📂 扫描教案库: ${libraryPath}\n`);

  const items = fs.readdirSync(libraryPath);
  let imported = 0;

  for (const item of items) {
    const itemPath = path.join(libraryPath, item);
    const stat = fs.statSync(itemPath);

    if (stat.isDirectory() && !item.startsWith('.')) {
      await importLesson(itemPath, item);
      imported++;
    }
  }

  console.log(`\n✅ 完成！共导入 ${imported} 个教案`);
}

main()
  .catch((error) => {
    console.error('导入失败:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
