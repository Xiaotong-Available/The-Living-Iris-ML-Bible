const { PrismaClient } = require('@prisma/client');
const path = require('path');

// 使用绝对路径
const dbPath = path.join(__dirname, '..', 'prisma', 'dev.db');
process.env.DATABASE_URL = `file:${dbPath}`;

const prisma = new PrismaClient();

async function checkRecentLessons() {
  try {
    console.log('📊 检查最近的教案...\n');

    // 获取最近5个教案
    const recentLessons = await prisma.lessonPlan.findMany({
      orderBy: {
        createdAt: 'desc'
      },
      take: 5,
      select: {
        id: true,
        title: true,
        nodeCount: true,
        createdAt: true,
        updatedAt: true
      }
    });

    if (recentLessons.length === 0) {
      console.log('❌ 数据库中没有教案');
      return;
    }

    console.log(`✅ 找到 ${recentLessons.length} 个最近的教案:\n`);
    
    recentLessons.forEach((lesson, index) => {
      const createdTime = new Date(lesson.createdAt).toLocaleString('zh-CN', { 
        timeZone: 'Asia/Shanghai',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      
      const updatedTime = new Date(lesson.updatedAt).toLocaleString('zh-CN', { 
        timeZone: 'Asia/Shanghai',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      
      console.log(`${index + 1}. 📚 ${lesson.title}`);
      console.log(`   ID: ${lesson.id}`);
      console.log(`   节点数: ${lesson.nodeCount}`);
      console.log(`   创建时间: ${createdTime}`);
      console.log(`   更新时间: ${updatedTime}`);
      console.log('');
    });

    // 获取总数
    const totalCount = await prisma.lessonPlan.count();
    console.log(`📊 数据库中共有 ${totalCount} 个教案`);

  } catch (error) {
    console.error('❌ 查询失败:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkRecentLessons();
