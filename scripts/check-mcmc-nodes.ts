import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function checkMcmcNodes() {
  try {
    const lesson = await prisma.lessonPlan.findUnique({
      where: { id: 'mcmc_sampling' },
      select: {
        id: true,
        title: true,
        eduflowSpec: true
      }
    });
    
    if (!lesson) {
      console.log('❌ 教案不存在');
      return;
    }
    
    console.log(`\n📚 教案: ${lesson.title}`);
    console.log(`ID: ${lesson.id}\n`);
    
    const spec = typeof lesson.eduflowSpec === 'string' 
      ? JSON.parse(lesson.eduflowSpec) 
      : lesson.eduflowSpec;
    
    const nodes = spec.nodes || [];
    
    console.log(`=== EduflowSpec中的节点 (${nodes.length}个) ===\n`);
    
    nodes.forEach((node: any, index: number) => {
      console.log(`${index + 1}. node_id: "${node.node_id}"`);
      console.log(`   title: ${node.title || node.knowledge_point}`);
      console.log('');
    });
    
    // 检查NodeHtml表中的记录
    const nodeHtmls = await prisma.nodeHtml.findMany({
      where: { lessonId: 'mcmc_sampling' },
      select: {
        nodeId: true,
        htmlContent: true
      }
    });
    
    console.log(`\n=== NodeHtml表中的记录 (${nodeHtmls.length}个) ===\n`);
    
    nodeHtmls.forEach((record, index) => {
      console.log(`${index + 1}. nodeId: "${record.nodeId}"`);
      console.log(`   htmlContent长度: ${record.htmlContent.length} 字符`);
      console.log('');
    });

  } catch (error) {
    console.error('查询失败:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkMcmcNodes();
