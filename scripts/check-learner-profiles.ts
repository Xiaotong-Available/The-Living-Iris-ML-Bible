import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function checkLearnerProfiles() {
  try {
    console.log(`\n=== 数据库教案总数检查 ===`);
    const total = await prisma.lessonPlan.count();
    console.log(`数据库中共有 ${total} 个教案\n`);
    
    const lessons = await prisma.lessonPlan.findMany({
      select: {
        id: true,
        title: true,
        learnerProfile: true,
        createdAt: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    
    console.log(`=== 最新 ${lessons.length} 个教案的学情数据 ===\n`);
    
    for (const lesson of lessons) {
      console.log(`📚 教案: ${lesson.title.substring(0, 50)}`);
      console.log(`   ID: ${lesson.id}`);
      console.log(`   创建时间: ${lesson.createdAt.toLocaleString('zh-CN')}`);
      console.log(`   原始数据: ${lesson.learnerProfile}`);
      
      try {
        const parsed = JSON.parse(lesson.learnerProfile);
        console.log(`   解析后:`);
        console.log(`     - education_level: ${parsed.education_level || '未设置'}`);
        console.log(`     - difficulty: ${parsed.difficulty || '未设置'}`);
        console.log(`     - major: ${parsed.major || '未设置'}`);
        console.log(`     - learning_style: ${parsed.learning_style || '未设置'}`);
      } catch (e) {
        console.log(`   ❌ JSON 解析失败: ${e}`);
      }
      console.log('');
    }

  } catch (error) {
    console.error('查询失败:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkLearnerProfiles();
