const { PrismaClient } = require('@prisma/client');
const path = require('path');

// 使用绝对路径
const dbPath = path.join(__dirname, '..', 'prisma', 'dev.db');
process.env.DATABASE_URL = `file:${dbPath}`;

const prisma = new PrismaClient();

async function clearLessons() {
  try {
    console.log('🗑️  开始清理数据库...\n');

    const lessonCount = await prisma.lessonPlan.count();
    const ratingCount = await prisma.lessonRating.count();
    const nodeHtmlCount = await prisma.nodeHtml.count();
    const logCount = await prisma.generationLog.count();

    console.log('📊 当前数据统计：');
    console.log(`   - 教案数量: ${lessonCount}`);
    console.log(`   - 评分数量: ${ratingCount}`);
    console.log(`   - 节点HTML: ${nodeHtmlCount}`);
    console.log(`   - 生成日志: ${logCount}\n`);

    if (lessonCount === 0) {
      console.log('✅ 数据库已经是空的，无需清理');
      return;
    }

    // 删除所有教案（会级联删除关联的评分和节点HTML）
    const deletedLessons = await prisma.lessonPlan.deleteMany({});
    console.log(`✅ 已删除 ${deletedLessons.count} 个教案（及关联数据）`);

    // 删除所有生成日志
    const deletedLogs = await prisma.generationLog.deleteMany({});
    console.log(`✅ 已删除 ${deletedLogs.count} 条生成日志`);

    console.log('\n🎉 数据库清理完成！');
  } catch (error) {
    console.error('❌ 清理失败:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

clearLessons();
