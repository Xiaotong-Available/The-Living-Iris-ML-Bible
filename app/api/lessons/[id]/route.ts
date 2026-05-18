import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db/prisma';
import fs from 'fs';
import path from 'path';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    console.log('📖 查找教案:', id);
    
    // 优先从数据库读取
    const lesson = await prisma.lessonPlan.findUnique({
      where: { id },
      include: {
        nodeHtmls: true,
        creator: {
          select: {
            nickname: true
          }
        }
      }
    });
    
    if (lesson) {
      console.log('✅ 从数据库找到教案:', id, lesson.title);
      
      // 解析 eduflowSpec
      let eduflowSpec = {};
      try {
        eduflowSpec = JSON.parse(lesson.eduflowSpec);
      } catch (e) {
        console.warn('解析 eduflowSpec 失败:', e);
      }
      
      // 解析 learnerProfile
      let learnerProfile = {};
      try {
        learnerProfile = JSON.parse(lesson.learnerProfile);
      } catch (e) {
        console.warn('解析 learnerProfile 失败:', e);
      }
      
      return NextResponse.json({
        id: lesson.id,
        title: lesson.title,
        description: lesson.description || '',
        subjectTags: lesson.subjectTags.split(',').filter(t => t.trim()),
        creatorNickname: lesson.creatorNickname,
        learnerProfile: learnerProfile,
        nodeCount: lesson.nodeCount,
        durationMinutes: lesson.durationMinutes,
        teachingStyle: lesson.teachingStyle || '',
        eduflowSpec: eduflowSpec,
        ratingAvg: lesson.ratingAvg,
        ratingCount: lesson.ratingCount,
        viewCount: lesson.viewCount,
        createdAt: lesson.createdAt.toISOString(),
        updatedAt: lesson.updatedAt.toISOString(),
        recentRatings: []
      });
    }
    
    // 降级：从文件系统读取（兼容旧教案）
    console.log('ℹ️  数据库中未找到，尝试从文件系统读取');
    
    const indexPath = path.join(process.cwd(), 'EduFlow', 'teaching_outputs', 'lesson_library', 'library_index.json');
    
    if (!fs.existsSync(indexPath)) {
      console.log('❌ 索引文件不存在');
      return NextResponse.json(
        { error: 'Lesson not found' },
        { status: 404 }
      );
    }

    const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));
    const lessonInfo = indexData.lessons?.find((l: any) => l.id === id);
    
    if (!lessonInfo) {
      console.log('❌ 教案不存在:', id);
      return NextResponse.json(
        { error: 'Lesson not found' },
        { status: 404 }
      );
    }
    
    // 读取教案的 meta.json
    const lessonDir = path.join(process.cwd(), 'EduFlow', 'teaching_outputs', 'lesson_library', lessonInfo.directory);
    const metaPath = path.join(lessonDir, 'meta.json');
    
    if (!fs.existsSync(metaPath)) {
      console.log('❌ meta.json 不存在:', lessonInfo.directory);
      return NextResponse.json(
        { error: 'Lesson metadata not found' },
        { status: 404 }
      );
    }
    
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
    
    console.log('✅ 从文件系统找到教案:', id, lessonInfo.title);
    
    // 构建 eduflowSpec
    const eduflowSpec = {
      title: meta.lesson_title || meta.topic,
      nodes: meta.planned_steps?.map((step: any, idx: number) => ({
        node_id: `N${String(idx + 1).padStart(2, '0')}`,
        node_type: step.operator_subtype,
        title: step.step_title || step.operator_subtype,
        teaching_intent: step.teaching_intent || '',
        knowledge_point: meta.topic,
        difficulty_level: meta.learner_profile?.learner_difficulty || 'core',
      })) || []
    };

    return NextResponse.json({
      id: lessonInfo.id,
      title: lessonInfo.title,
      description: lessonInfo.description || '',
      subjectTags: lessonInfo.subject_tags || [],
      creatorNickname: 'EduFlow',
      learnerProfile: lessonInfo.learner_profile || {},
      nodeCount: lessonInfo.stats?.total_operators || 0,
      durationMinutes: lessonInfo.stats?.total_duration_minutes || 30,
      teachingStyle: '',
      eduflowSpec: eduflowSpec,
      ratingAvg: null,
      ratingCount: 0,
      viewCount: 0,
      createdAt: lessonInfo.created_at || new Date().toISOString(),
      updatedAt: lessonInfo.created_at || new Date().toISOString(),
      recentRatings: []
    });

  } catch (error: any) {
    console.error('Get lesson error:', error);
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    console.log('🗑️ 删除教案:', id);
    
    // 本地部署模式，直接允许删除操作
    // 1. 优先从数据库删除
    let deletedFromDb = false;
    try {
      const dbLesson = await prisma.lessonPlan.findUnique({
        where: { id }
      });
      
      if (dbLesson) {
        await prisma.lessonPlan.delete({
          where: { id }
        });
        console.log('✅ 已从数据库删除:', id);
        deletedFromDb = true;
      }
    } catch (dbError) {
      console.log('ℹ️  数据库删除失败或不存在:', dbError);
    }
    
    // 3. 从文件系统删除（兼容旧教案）
    let deletedFromFs = false;
    const indexPath = path.join(process.cwd(), 'EduFlow', 'teaching_outputs', 'lesson_library', 'library_index.json');
    
    if (fs.existsSync(indexPath)) {
      try {
        const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));
        const lessonInfo = indexData.lessons?.find((l: any) => l.id === id);
        
        if (lessonInfo) {
          // 删除教案目录
          const lessonDir = path.join(process.cwd(), 'EduFlow', 'teaching_outputs', 'lesson_library', lessonInfo.directory);
          
          if (fs.existsSync(lessonDir)) {
            fs.rmSync(lessonDir, { recursive: true, force: true });
            console.log('✅ 已删除教案目录:', lessonInfo.directory);
          }
          
          // 从索引中移除
          indexData.lessons = indexData.lessons.filter((l: any) => l.id !== id);
          fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf-8');
          console.log('✅ 已从索引中移除:', id);
          deletedFromFs = true;
        }
      } catch (fsError) {
        console.log('ℹ️  文件系统删除失败:', fsError);
      }
    }
    
    // 4. 检查是否至少有一个删除成功
    if (!deletedFromDb && !deletedFromFs) {
      return NextResponse.json(
        { error: 'Lesson not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      message: '教案已删除'
    });

  } catch (error: any) {
    console.error('Delete lesson error:', error);
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}
