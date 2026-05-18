import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function checkNodeHtmls() {
  try {
    // 获取所有教案
    const lessons = await prisma.lessonPlan.findMany({
      select: {
        id: true,
        title: true,
        createdAt: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    
    console.log(`\n=== 共有 ${lessons.length} 个教案 ===\n`);
    
    for (const lesson of lessons) {
      const nodeHtmls = await prisma.nodeHtml.findMany({
        where: { lessonId: lesson.id },
        select: {
          nodeId: true,
          htmlContent: true
        }
      });
      
      console.log(`📚 ${lesson.title.substring(0, 50)}`);
      console.log(`   ID: ${lesson.id}`);
      console.log(`   创建时间: ${lesson.createdAt.toLocaleString('zh-CN')}`);
      console.log(`   NodeHtml数量: ${nodeHtmls.length}`);
      
      if (nodeHtmls.length > 0) {
        console.log(`   节点IDs: ${nodeHtmls.map(n => n.nodeId).join(', ')}`);
        console.log(`   总大小: ${(nodeHtmls.reduce((sum, n) => sum + n.htmlContent.length, 0) / 1024).toFixed(1)} KB`);
      } else {
        console.log(`   ⚠️  没有HTML数据（可能是旧教案，需要从文件系统读取）`);
      }
      console.log('');
    }

  } catch (error) {
    console.error('查询失败:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkNodeHtmls();
