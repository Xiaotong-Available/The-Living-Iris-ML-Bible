import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

interface MetaJson {
  topic: string;
  topic_context: string;
  learner_profile: {
    difficulty: string;
    major?: string;
    math_background?: string;
    prior_knowledge?: string[];
    learning_style?: string;
  };
  created_at: string;
  summary: Array<{
    operator_subtype: string;
    html_status: string;
    html_path: string | null;
    html_size: number;
    duration: number;
  }>;
}

async function importLegacyLesson(lessonDir: string, lessonId: string) {
  const metaPath = path.join(lessonDir, 'meta.json');
  
  if (!fs.existsSync(metaPath)) {
    console.log(`⚠️  跳过 ${lessonId}: 缺少 meta.json`);
    return;
  }

  const meta: MetaJson = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
  
  // 统计成功的节点
  const successfulNodes = meta.summary.filter(s => s.html_status === 'ok' && s.html_path);
  
  if (successfulNodes.length === 0) {
    console.log(`⚠️  跳过 ${lessonId}: 没有成功生成的节点`);
    return;
  }

  // 计算总时长
  const totalDuration = Math.round(
    meta.summary.reduce((sum, s) => sum + (s.duration || 0), 0) / 60
  );

  // 提取标签（从topic或topic_context）
  const subjectTags = extractTags(meta.topic, meta.topic_context);

  console.log(`📚 导入 ${lessonId}...`);
  console.log(`   标题: ${meta.topic}`);
  console.log(`   节点数: ${successfulNodes.length}`);
  console.log(`   标签: ${subjectTags.join(', ')}`);

  // 检查是否已存在
  const existing = await prisma.lessonPlan.findUnique({
    where: { id: lessonId }
  });

  if (existing) {
    console.log(`   ⏭️  已存在，跳过`);
    return;
  }

  // 获取或创建占位用户
  let legacyUser = await prisma.user.findUnique({
    where: { email: 'legacy@eduflow.local' }
  });

  if (!legacyUser) {
    legacyUser = await prisma.user.create({
      data: {
        email: 'legacy@eduflow.local',
        nickname: '历史数据',
        password: 'legacy',
        role: 'teacher'
      }
    });
  }

  // 插入LessonPlan
  const lesson = await prisma.lessonPlan.create({
    data: {
      id: lessonId,
      title: meta.topic,
      description: meta.topic_context.substring(0, 500),
      subjectTags: subjectTags.join(','),
      creatorId: legacyUser.id,
      creatorNickname: legacyUser.nickname,
      learnerProfile: JSON.stringify(meta.learner_profile),
      eduflowSpec: JSON.stringify({
        nodes: successfulNodes.map(n => ({
          operator: n.operator_subtype,
          status: 'completed'
        })),
        legacy: true
      }),
      nodeCount: successfulNodes.length,
      durationMinutes: totalDuration,
      teachingStyle: meta.learner_profile.learning_style || null,
      createdAt: new Date(meta.created_at),
      updatedAt: new Date(meta.created_at)
    }
  });

  // 插入NodeHtml记录
  for (const node of successfulNodes) {
    if (!node.html_path) continue;

    const htmlPath = node.html_path.replace(/\\/g, '/');
    const relativePath = htmlPath.split('teaching_outputs/lesson_library/')[1];
    
    if (!relativePath) {
      console.log(`   ⚠️  跳过节点: 无法解析路径 ${htmlPath}`);
      continue;
    }

    await prisma.nodeHtml.create({
      data: {
        lessonId: lessonId,
        nodeId: node.operator_subtype,
        htmlContent: '', // 不存储实际内容，只记录路径
        createdAt: new Date(meta.created_at),
        updatedAt: new Date(meta.created_at)
      }
    });
  }

  console.log(`   ✅ 导入完成`);
}

function extractTags(topic: string, context: string): string[] {
  const tags: string[] = [];
  
  // 常见关键词映射
  const keywordMap: Record<string, string> = {
    '贝叶斯': '贝叶斯推断',
    '对比学习': '对比学习',
    'contrastive': '对比学习',
    '扩散模型': '扩散模型',
    'diffusion': '扩散模型',
    'GAN': '生成对抗网络',
    '博弈': '博弈论',
    '图神经': '图神经网络',
    'GNN': '图神经网络',
    '信息论': '信息论',
    '流形': '流形学习',
    'manifold': '流形学习',
    'MCMC': 'MCMC采样',
    '马尔可夫': 'MCMC采样',
    'ODE': '神经ODE',
    'PageRank': 'PageRank',
    '策略梯度': '强化学习',
    'policy gradient': '强化学习',
    'SVD': '矩阵分解',
    'PCA': '降维',
    '词嵌入': 'NLP',
    'Word2vec': 'NLP'
  };

  const text = (topic + ' ' + context).toLowerCase();
  
  for (const [keyword, tag] of Object.entries(keywordMap)) {
    if (text.includes(keyword.toLowerCase()) && !tags.includes(tag)) {
      tags.push(tag);
    }
  }

  // 如果没有匹配到标签，使用topic的前几个字
  if (tags.length === 0) {
    tags.push(topic.split(/[：、，\s]/)[0].substring(0, 10));
  }

  return tags.slice(0, 3); // 最多3个标签
}

async function main() {
  const libraryDir = path.join(__dirname, '../EduFlow/teaching_outputs/lesson_library');
  
  // 要导入的旧教案目录
  const legacyLessons = [
    'bayesian_inference',
    'contrastive_learning',
    'diffusion_models',
    'gan_game_theory',
    'graph_neural_networks',
    'information_theory',
    'manifold_learning',
    'mcmc_sampling',
    'neural_odes',
    'policy_gradient_rl',
    'svd_pca',
    '词嵌入技术(TF-IDF、Word2vec、负采样、词向量运算)'
  ];

  console.log(`开始导入 ${legacyLessons.length} 个旧教案...\n`);

  for (const lessonId of legacyLessons) {
    const lessonDir = path.join(libraryDir, lessonId);
    
    if (!fs.existsSync(lessonDir)) {
      console.log(`⚠️  跳过 ${lessonId}: 目录不存在`);
      continue;
    }

    try {
      await importLegacyLesson(lessonDir, lessonId);
    } catch (error) {
      console.error(`❌ 导入 ${lessonId} 失败:`, error);
    }
  }

  console.log('\n✅ 所有旧教案导入完成');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
