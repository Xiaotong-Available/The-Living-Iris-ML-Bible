import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function fixHtmlApiUrls() {
  try {
    console.log('🔍 开始扫描所有教案的HTML节点...\n');

    // 获取所有NodeHtml记录
    const allNodeHtmls = await prisma.nodeHtml.findMany({
      select: {
        id: true,
        lessonId: true,
        nodeId: true,
        htmlContent: true
      }
    });

    console.log(`📊 找到 ${allNodeHtmls.length} 个HTML节点\n`);

    let updatedCount = 0;
    let skippedCount = 0;

    for (const nodeHtml of allNodeHtmls) {
      const originalHtml = nodeHtml.htmlContent || '';
      
      // 检查是否包含需要替换的URL
      const needsUpdate = 
        originalHtml.includes('localhost:8000') || 
        originalHtml.includes('localhost:8504') ||
        originalHtml.includes('127.0.0.1:8000') ||
        originalHtml.includes('127.0.0.1:8504');

      if (!needsUpdate) {
        skippedCount++;
        continue;
      }

      // 批量替换所有localhost引用
      let updatedHtml = originalHtml
        .replace(/http:\/\/localhost:8000/g, 'http://129.204.166.85:8504')
        .replace(/http:\/\/localhost:8504/g, 'http://129.204.166.85:8504')
        .replace(/http:\/\/127\.0\.0\.1:8000/g, 'http://129.204.166.85:8504')
        .replace(/http:\/\/127\.0\.0\.1:8504/g, 'http://129.204.166.85:8504');

      // 更新数据库
      await prisma.nodeHtml.update({
        where: { id: nodeHtml.id },
        data: { htmlContent: updatedHtml }
      });

      updatedCount++;
      console.log(`✅ 已更新: ${nodeHtml.lessonId} / ${nodeHtml.nodeId}`);
    }

    console.log('\n📊 更新完成:');
    console.log(`  已更新: ${updatedCount} 个节点`);
    console.log(`  已跳过: ${skippedCount} 个节点（无需更新）`);
    console.log(`  总计: ${allNodeHtmls.length} 个节点`);

    if (updatedCount > 0) {
      console.log('\n✅ 所有旧教案的API地址已更新为: http://129.204.166.85:8504');
      console.log('   现在旧教案的AI导师对话功能应该可以正常使用了');
    }

  } catch (error) {
    console.error('❌ 错误:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// 执行修复
console.log('⚠️  警告: 此脚本将批量修改数据库中的HTML内容');
console.log('   将 localhost:8000/8504 替换为 129.204.166.85:8504\n');

fixHtmlApiUrls();
