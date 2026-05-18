import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const {
      lessonId,
      userEmail,
      versionType = 'eduflow',
      dslVersion = 'v2',
      agentVersion = 'v2',
      q1StructureClarity,
      q1Comment,
      q2AdaptiveVisible,
      q2Comment,
      q3InteractionUseful,
      q3Comment,
      q4OverallSatisfaction,
      q5WouldUse,
      q6GeneralFeedback
    } = body;

    // 验证必填字段
    if (!lessonId || !q1StructureClarity || !q2AdaptiveVisible || 
        !q3InteractionUseful || !q4OverallSatisfaction || !q5WouldUse) {
      return NextResponse.json(
        { success: false, message: '缺少必填字段' },
        { status: 400 }
      );
    }

    // 验证评分范围
    const scores = [q1StructureClarity, q2AdaptiveVisible, q3InteractionUseful, q4OverallSatisfaction];
    if (scores.some(s => s < 1 || s > 5)) {
      return NextResponse.json(
        { success: false, message: '评分必须在1-5之间' },
        { status: 400 }
      );
    }

    // 验证教案是否存在
    const lessonExists = await prisma.lessonPlan.findUnique({
      where: { id: lessonId }
    });

    if (!lessonExists) {
      console.error(`❌ 教案不存在: ${lessonId}`);
      return NextResponse.json(
        { success: false, message: `教案ID不存在，请先保存教案后再评分。ID: ${lessonId}` },
        { status: 404 }
      );
    }

    // 保存评分
    const rating = await prisma.lessonRating.create({
      data: {
        lessonId,
        userEmail,
        versionType,
        dslVersion,
        agentVersion,
        q1StructureClarity,
        q1Comment,
        q2AdaptiveVisible,
        q2Comment,
        q3InteractionUseful,
        q3Comment,
        q4OverallSatisfaction,
        q5WouldUse,
        q6GeneralFeedback
      }
    });

    // 更新教案的平均评分
    const avgRating = await prisma.lessonRating.aggregate({
      where: { lessonId },
      _avg: { q4OverallSatisfaction: true },
      _count: true
    });

    await prisma.lessonPlan.update({
      where: { id: lessonId },
      data: {
        ratingAvg: avgRating._avg.q4OverallSatisfaction,
        ratingCount: avgRating._count
      }
    });

    console.log(`✅ 评分已保存: ${rating.id}, 版本: ${versionType}, 整体满意度: ${q4OverallSatisfaction}/5`);

    return NextResponse.json({
      success: true,
      ratingId: rating.id,
      message: '感谢您的评分！'
    });

  } catch (error: any) {
    console.error('❌ 保存评分失败:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: '保存失败，请稍后重试',
        error: error.message 
      },
      { status: 500 }
    );
  }
}

// 获取教案的评分统计
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const lessonId = searchParams.get('lessonId');

    if (!lessonId) {
      return NextResponse.json(
        { success: false, message: '缺少lessonId参数' },
        { status: 400 }
      );
    }

    // 获取评分统计
    const stats = await prisma.lessonRating.groupBy({
      by: ['versionType'],
      where: { lessonId },
      _avg: {
        q1StructureClarity: true,
        q2AdaptiveVisible: true,
        q3InteractionUseful: true,
        q4OverallSatisfaction: true
      },
      _count: true
    });

    // 获取详细评分
    const ratings = await prisma.lessonRating.findMany({
      where: { lessonId },
      orderBy: { createdAt: 'desc' },
      take: 20
    });

    return NextResponse.json({
      success: true,
      stats,
      ratings
    });

  } catch (error: any) {
    console.error('❌ 获取评分统计失败:', error);
    return NextResponse.json(
      { success: false, message: '获取失败', error: error.message },
      { status: 500 }
    );
  }
}
