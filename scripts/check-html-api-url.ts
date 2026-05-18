import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function checkHtmlApiUrl() {
  try {
    // 先列出所有最近的教案
    const recentLessons = await prisma.lessonPlan.findMany({
      select: {
        id: true,
        title: true,
        createdAt: true
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 10
    });

    console.log('\n📚 最近10个教案:');
    recentLessons.forEach((l, idx) => {
      console.log(`  ${idx + 1}. ${l.id} - ${l.title} (${l.createdAt.toLocaleString('zh-CN')})`);
    });

    // 检查最新的教案（PageRank）
    const lesson = recentLessons[0];
    
    if (!lesson) {
      console.log('\n❌ 数据库中没有教案');
      return;
    }

    console.log('\n📚 教案信息:');
    console.log(`  ID: ${lesson.id}`);
    console.log(`  标题: ${lesson.title}`);
    console.log(`  创建时间: ${lesson.createdAt.toLocaleString('zh-CN')}`);

    // 获取该教案的所有HTML节点
    const nodeHtmls = await prisma.nodeHtml.findMany({
      where: {
        lessonId: lesson.id
      },
      select: {
        nodeId: true,
        htmlContent: true
      },
      orderBy: {
        nodeId: 'asc'
      }
    });

    console.log(`\n🔍 检查 ${nodeHtmls.length} 个节点的HTML内容...\n`);

    let foundLocalhost8000 = false;
    let foundCorrectUrl = false;

    for (const node of nodeHtmls) {
      const html = node.htmlContent || '';
      
      // 检查是否包含 localhost:8000
      if (html.includes('localhost:8000')) {
        foundLocalhost8000 = true;
        console.log(`❌ ${node.nodeId}: 包含 localhost:8000`);
        
        // 提取包含该URL的代码片段
        const lines = html.split('\n');
        for (let i = 0; i < lines.length; i++) {
          if (lines[i].includes('localhost:8000')) {
            console.log(`   第 ${i + 1} 行: ${lines[i].trim().substring(0, 100)}...`);
          }
        }
        console.log('');
      }
      
      // 检查是否包含正确的URL
      if (html.includes('129.204.166.85:8504')) {
        foundCorrectUrl = true;
        console.log(`✅ ${node.nodeId}: 包含正确的服务器地址`);
      }
    }

    console.log('\n📊 检查结果:');
    console.log(`  硬编码 localhost:8000: ${foundLocalhost8000 ? '是 ❌' : '否 ✅'}`);
    console.log(`  使用正确服务器地址: ${foundCorrectUrl ? '是 ✅' : '否 ❌'}`);
    
    if (foundLocalhost8000) {
      console.log('\n⚠️  结论: 该教案HTML中确实硬编码了 localhost:8000');
      console.log('   即使后端配置更新，这个教案的聊天功能仍然会报错');
      console.log('   解决方案: 删除此教案后重新生成');
    }

  } catch (error) {
    console.error('❌ 错误:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkHtmlApiUrl();
