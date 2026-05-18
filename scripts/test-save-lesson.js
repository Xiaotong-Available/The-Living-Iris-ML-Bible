const { PrismaClient } = require('@prisma/client');
const path = require('path');

// 使用绝对路径
const dbPath = path.join(__dirname, '..', 'prisma', 'dev.db');
process.env.DATABASE_URL = `file:${dbPath}`;

const prisma = new PrismaClient();

async function testSaveLesson() {
  try {
    console.log('🧪 测试保存教案到数据库...\n');

    const mockUserId = '00000000-0000-0000-0000-000000000001';
    
    // 检查用户是否存在
    const user = await prisma.user.findUnique({
      where: { id: mockUserId }
    });
    
    if (!user) {
      console.log('❌ 用户不存在，先创建测试用户...');
      await prisma.user.create({
        data: {
          id: mockUserId,
          email: 'test@example.com',
          nickname: '测试用户',
          role: 'teacher'
        }
      });
      console.log('✅ 测试用户已创建');
    } else {
      console.log('✅ 测试用户已存在:', user.email);
    }

    // 尝试保存教案
    console.log('\n📝 保存测试教案...');
    
    const testLesson = {
      title: '测试教案',
      description: '这是一个测试教案',
      subjectTags: '测试,数学',
      creatorId: mockUserId,
      creatorNickname: '测试用户',
      learnerProfile: JSON.stringify({
        bloom_level: 'apply',
        prior_knowledge: 40,
        difficulty_level: 'core',
        interaction_level: 'medium',
        learning_goal: 'study',
        special_needs: []
      }),
      nodeCount: 3,
      durationMinutes: 30,
      teachingStyle: 'academic',
      eduflowSpec: JSON.stringify({
        lesson_id: 'L001',
        lesson_title: '测试教案',
        nodes: [
          {
            node_id: 'N01',
            title: '测试节点',
            node_type: 'intro',
            knowledge_point: '[KP01] 测试知识点'
          }
        ]
      })
    };

    console.log('数据准备完成:');
    console.log('  - title:', testLesson.title);
    console.log('  - subjectTags:', testLesson.subjectTags, '(类型:', typeof testLesson.subjectTags, ')');
    console.log('  - learnerProfile长度:', testLesson.learnerProfile.length);
    console.log('  - eduflowSpec长度:', testLesson.eduflowSpec.length);

    const lesson = await prisma.lessonPlan.create({
      data: testLesson
    });

    console.log('\n✅ 教案保存成功!');
    console.log('  - ID:', lesson.id);
    console.log('  - 标题:', lesson.title);
    console.log('  - 创建时间:', lesson.createdAt);

  } catch (error) {
    console.error('\n❌ 保存失败，详细错误:');
    console.error(error);
    
    if (error.code) {
      console.error('\n错误代码:', error.code);
    }
    if (error.meta) {
      console.error('错误元数据:', error.meta);
    }
  } finally {
    await prisma.$disconnect();
  }
}

testSaveLesson();
