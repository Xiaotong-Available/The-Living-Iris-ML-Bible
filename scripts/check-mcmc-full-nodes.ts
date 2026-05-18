import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function checkFullNodes() {
  try {
    const lesson = await prisma.lessonPlan.findUnique({
      where: { id: 'mcmc_sampling' },
      select: {
        eduflowSpec: true
      }
    });
    
    if (!lesson) {
      console.log('❌ 教案不存在');
      return;
    }
    
    const spec = typeof lesson.eduflowSpec === 'string' 
      ? JSON.parse(lesson.eduflowSpec) 
      : lesson.eduflowSpec;
    
    const nodes = spec.nodes || [];
    
    console.log(`\n=== 节点完整结构 ===\n`);
    
    // 只看第一个节点的完整结构
    console.log(JSON.stringify(nodes[0], null, 2));

  } catch (error) {
    console.error('查询失败:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkFullNodes();
