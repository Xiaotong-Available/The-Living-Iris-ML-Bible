import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    
    const page = parseInt(searchParams.get('page') || '1');
    const limit = Math.min(parseInt(searchParams.get('limit') || '12'), 50);
    const sort = searchParams.get('sort') || 'latest';
    const subject = searchParams.get('subject')?.split(',').filter(Boolean);
    const difficulty = searchParams.get('difficulty')?.split(',').filter(Boolean);
    const minRating = parseFloat(searchParams.get('min_rating') || '0');
    const nodeCount = parseInt(searchParams.get('node_count') || '0');

    // 构建查询条件
    const where: any = {};
    
    if (subject && subject.length > 0) {
      where.subjectTags = { hasSome: subject };
    }
    
    if (difficulty && difficulty.length > 0) {
      where.learnerProfile = {
        path: ['difficulty'],
        in: difficulty
      };
    }
    
    if (minRating > 0) {
      where.ratingAvg = { gte: minRating };
    }
    
    if (nodeCount > 0) {
      where.nodeCount = nodeCount;
    }

    // 排序
    let orderBy: any;
    switch (sort) {
      case 'rating':
        orderBy = [{ ratingAvg: 'desc' }, { createdAt: 'desc' }];
        break;
      case 'popular':
        orderBy = [{ viewCount: 'desc' }, { createdAt: 'desc' }];
        break;
      default:
        orderBy = { createdAt: 'desc' };
    }

    // 查询
    const [lessons, total] = await Promise.all([
      prisma.lessonPlan.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          title: true,
          description: true,
          subjectTags: true,
          creatorNickname: true,
          learnerProfile: true,
          nodeCount: true,
          durationMinutes: true,
          ratingAvg: true,
          ratingCount: true,
          viewCount: true,
          createdAt: true
        }
      }),
      prisma.lessonPlan.count({ where })
    ]);

    // 格式化数据，适配SQLite存储格式
    const formattedLessons = lessons.map(lesson => {
      let learnerProfile = {};
      try {
        learnerProfile = JSON.parse(lesson.learnerProfile);
      } catch (e) {
        console.warn('解析 learnerProfile 失败:', lesson.id);
      }
      
      return {
        ...lesson,
        subjectTags: Array.isArray(lesson.subjectTags)
          ? lesson.subjectTags
          : (lesson.subjectTags || '').split(',').filter(t => t.trim()),
        learnerProfile: learnerProfile,
        createdAt: lesson.createdAt.toISOString()
      };
    });

    return NextResponse.json({
      lessons: formattedLessons,
      pagination: {
        total,
        page,
        limit,
        total_pages: Math.ceil(total / limit)
      }
    });

  } catch (error: any) {
    console.error('List lessons error:', error);
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}
