import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(req: NextRequest) {
  try {
    console.log('📖 从文件系统获取教案列表');
    
    // 从 library_index.json 读取教案列表
    const indexPath = path.join(process.cwd(), 'EduFlow', 'teaching_outputs', 'lesson_library', 'library_index.json');
    
    if (!fs.existsSync(indexPath)) {
      console.warn('⚠️ library_index.json 不存在，返回空列表');
      return NextResponse.json({
        lessons: [],
        total: 0
      });
    }

    const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));
    const lessons = indexData.lessons || [];

    console.log(`✅ 找到 ${lessons.length} 个教案`);

    // 转换为前端需要的格式
    const formattedLessons = lessons.map((lesson: any) => {
      return {
        id: lesson.id,
        title: lesson.title,
        description: lesson.description || '',
        subjectTags: lesson.subject_tags || [],
        creatorNickname: 'EduFlow',
        nodeCount: lesson.stats?.total_operators || 0,
        durationMinutes: lesson.stats?.total_duration_minutes || 30,
        viewCount: 0,
        ratingAvg: null,
        createdAt: lesson.created_at || new Date().toISOString(),
        updatedAt: lesson.created_at || new Date().toISOString(),
        hasSpec: true
      };
    });

    return NextResponse.json({
      lessons: formattedLessons,
      total: formattedLessons.length
    });

  } catch (error: any) {
    console.error('❌ 获取教案列表失败:', error);
    return NextResponse.json(
      { error: '获取教案列表失败', message: error.message },
      { status: 500 }
    );
  }
}
