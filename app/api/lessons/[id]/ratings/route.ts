import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db/prisma';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Next.js 15: params是Promise，必须await
    const { id: lessonId } = await params;
    
    const body = await req.json();
    console.log('📝 收到评价请求:', {
      lessonId,
      scores: {
        structure: body.structure_score,
        content: body.content_score,
        adaptation: body.adaptation_score,
        innovation: body.innovation_score,
        usability: body.usability_score
      }
    });

    // 检查教案是否存在（先查数据库，如果不存在则从文件系统查找并创建占位记录）
    let lesson = await prisma.lessonPlan.findUnique({
      where: { id: lessonId }
    });

    if (!lesson) {
      // 从文件系统读取教案信息
      const fs = require('fs');
      const path = require('path');
      const indexPath = path.join(process.cwd(), 'EduFlow', 'teaching_outputs', 'lesson_library', 'library_index.json');
      
      if (fs.existsSync(indexPath)) {
        const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));
        const lessonInfo = indexData.lessons?.find((l: any) => l.id === lessonId);
        
        if (lessonInfo) {
          // 读取meta.json获取详细信息
          const lessonDir = path.join(process.cwd(), 'EduFlow', 'teaching_outputs', 'lesson_library', lessonInfo.directory);
          const metaPath = path.join(lessonDir, 'meta.json');
          
          if (fs.existsSync(metaPath)) {
            const meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
            
            // 确保系统用户存在
            let systemUser = await prisma.user.findUnique({
              where: { email: 'system@eduflow.local' }
            });
            
            if (!systemUser) {
              systemUser = await prisma.user.create({
                data: {
                  email: 'system@eduflow.local',
                  password: 'local-deploy',
                  nickname: 'EduFlow System',
                  role: 'teacher'
                }
              });
              console.log('✅ 创建系统用户');
            }
            
            // 创建数据库占位记录以支持评分
            lesson = await prisma.lessonPlan.create({
              data: {
                id: lessonId,
                title: lessonInfo.title,
                description: lessonInfo.description || '',
                creatorId: systemUser.id,
                creatorNickname: 'EduFlow',
                nodeCount: lessonInfo.stats?.total_operators || 0,
                durationMinutes: lessonInfo.stats?.total_duration_minutes || 30,
                subjectTags: JSON.stringify(lessonInfo.subject_tags || []),
                learnerProfile: JSON.stringify(lessonInfo.learner_profile || {}),
                eduflowSpec: JSON.stringify({
                  title: meta.lesson_title || meta.topic,
                  nodes: meta.planned_steps || []
                }),
                ratingAvg: null,
                ratingCount: 0,
                viewCount: 0
              }
            });
            console.log('✅ 为文件系统教案创建数据库占位记录:', lessonId);
          }
        }
      }
      
      if (!lesson) {
        return NextResponse.json(
          { error: 'Lesson not found' },
          { status: 404 }
        );
      }
    }

    // 验证必填字段
    const structureScore = body.structure_score || 0;
    const contentScore = body.content_score || 0;
    const adaptationScore = body.adaptation_score || 0;
    const innovationScore = body.innovation_score || 0;
    const usabilityScore = body.usability_score || 0;

    if (structureScore < 1 || structureScore > 5) {
      return NextResponse.json(
        { error: '结构合理性评分必须在1-5之间' },
        { status: 400 }
      );
    }

    // 计算综合评分（5个维度的平均值）
    const overallScore = Math.round(
      (structureScore + contentScore + adaptationScore + innovationScore + usabilityScore) / 5
    );

    // 创建评价（匹配schema字段）
    const rating = await prisma.lessonRating.create({
      data: {
        lessonId: lessonId,
        raterId: null, // 允许匿名评价
        userEmail: body.userEmail || null,
        versionType: body.versionType || 'eduflow',
        dslVersion: body.dslVersion || 'v2',
        agentVersion: body.agentVersion || 'v2',
        // 映射前端字段到schema字段
        q1StructureClarity: structureScore,
        q1Comment: body.comment || null,
        q2AdaptiveVisible: adaptationScore,
        q2Comment: null,
        q3InteractionUseful: usabilityScore,
        q3Comment: null,
        q4OverallSatisfaction: overallScore,
        q5WouldUse: 'yes', // 默认值，前端未提供
        q6GeneralFeedback: body.comment || null
      }
    });

    // 更新教案平均分
    const ratings = await prisma.lessonRating.findMany({
      where: { lessonId: lessonId },
      select: { q4OverallSatisfaction: true }
    });

    const avgScore = ratings.reduce((sum, r) => sum + r.q4OverallSatisfaction, 0) / ratings.length;

    await prisma.lessonPlan.update({
      where: { id: lessonId },
      data: {
        ratingAvg: avgScore,
        ratingCount: ratings.length
      }
    });

    console.log('✅ 评价保存成功:', {
      ratingId: rating.id,
      lessonId: lessonId,
      overallScore,
      avgScore: avgScore.toFixed(2)
    });

    return NextResponse.json({
      rating_id: rating.id,
      overall_satisfaction: rating.q4OverallSatisfaction,
      created_at: rating.createdAt.toISOString()
    }, { status: 201 });

  } catch (error: any) {
    console.error('Rating error:', error);
    
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      );
    }

    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'You have already rated this lesson' },
        { status: 409 }
      );
    }
    
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Next.js 15: params是Promise，必须await
    const { id: lessonId } = await params;
    
    // 本地部署模式，所有人都可以查看评分详情
    const isAdmin = true; // 本地部署默认所有人都有管理员权限
    
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 50);

    // 计算统计信息（所有人都可以看到）
    const allRatings = await prisma.lessonRating.findMany({
      where: { lessonId: lessonId },
      select: {
        q1StructureClarity: true,
        q2AdaptiveVisible: true,
        q3InteractionUseful: true,
        q4OverallSatisfaction: true
      }
    });

    const statistics = allRatings.length > 0 ? {
      avg_structure: allRatings.reduce((sum, r) => sum + r.q1StructureClarity, 0) / allRatings.length,
      avg_adaptive: allRatings.reduce((sum, r) => sum + r.q2AdaptiveVisible, 0) / allRatings.length,
      avg_interaction: allRatings.reduce((sum, r) => sum + r.q3InteractionUseful, 0) / allRatings.length,
      overall_avg: allRatings.reduce((sum, r) => sum + r.q4OverallSatisfaction, 0) / allRatings.length
    } : null;

    // 只有管理员能查看详细评分列表
    if (!isAdmin) {
      return NextResponse.json({
        ratings: [],
        pagination: {
          total: 0,
          page: 1,
          limit: 10
        },
        statistics,
        message: '只有管理员可以查看评分细则'
      });
    }

    // 管理员：返回详细信息
    const [ratings, total] = await Promise.all([
      prisma.lessonRating.findMany({
        where: { lessonId: lessonId },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          rater: {
            select: {
              nickname: true,
              email: true,
              role: true
            }
          }
        }
      }),
      prisma.lessonRating.count({
        where: { lessonId: lessonId }
      })
    ]);

    return NextResponse.json({
      ratings: ratings.map(r => ({
        id: r.id,
        rater_nickname: r.rater?.nickname || '匿名用户',
        rater_email: r.rater?.email,
        rater_role: r.rater?.role,
        user_email: r.userEmail,
        q1_structure: r.q1StructureClarity,
        q1_comment: r.q1Comment,
        q2_adaptive: r.q2AdaptiveVisible,
        q2_comment: r.q2Comment,
        q3_interaction: r.q3InteractionUseful,
        q3_comment: r.q3Comment,
        q4_overall: r.q4OverallSatisfaction,
        q5_would_use: r.q5WouldUse,
        q6_feedback: r.q6GeneralFeedback,
        created_at: r.createdAt.toISOString()
      })),
      pagination: {
        total,
        page,
        limit
      },
      statistics
    });

  } catch (error: any) {
    console.error('Get ratings error:', error);
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}
