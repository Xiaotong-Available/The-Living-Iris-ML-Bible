import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import fs from 'fs';
import path from 'path';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    
    console.log('📖 读取 HTML 组件:', id);
    
    // 优先从数据库读取
    const nodeHtmls = await prisma.nodeHtml.findMany({
      where: { lessonId: id },
      orderBy: { nodeId: 'asc' }
    });
    
    if (nodeHtmls.length > 0) {
      // 检查是否所有内容都为空（占位记录）
      const hasContent = nodeHtmls.some(node => node.htmlContent && node.htmlContent.trim().length > 0);
      
      if (hasContent) {
        console.log(`✅ 从数据库找到 ${nodeHtmls.length} 个 HTML 组件`);
        
        const htmlMap: Record<string, string> = {};
        nodeHtmls.forEach(node => {
          if (node.htmlContent && node.htmlContent.trim().length > 0) {
            htmlMap[node.nodeId] = node.htmlContent;
          }
        });
        
        return NextResponse.json({
          success: true,
          htmlComponents: htmlMap
        });
      }
      
      console.log('⚠️  数据库记录存在但内容为空，降级到文件系统');
    }
    
    // 降级：从文件系统读取（兼容旧教案）
    console.log('ℹ️  数据库中未找到，尝试从文件系统读取');
    
    // 从 library_index.json 读取教案信息
    const indexPath = path.join(process.cwd(), 'EduFlow', 'teaching_outputs', 'lesson_library', 'library_index.json');
    
    if (!fs.existsSync(indexPath)) {
      console.log('❌ 索引文件不存在');
      return NextResponse.json(
        { error: 'Lesson library index not found' },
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
    
    // 读取教案目录下的所有HTML文件
    const lessonDir = path.join(process.cwd(), 'EduFlow', 'teaching_outputs', 'lesson_library', lessonInfo.directory);
    
    if (!fs.existsSync(lessonDir)) {
      console.log('❌ 教案目录不存在:', lessonInfo.directory);
      return NextResponse.json(
        { error: 'Lesson directory not found' },
        { status: 404 }
      );
    }
    
    // 读取所有HTML文件（排除composition.html）
    const htmlFiles = fs.readdirSync(lessonDir)
      .filter(f => f.endsWith('.html') && f !== 'composition.html')
      .sort();
    
    console.log(`✅ 找到 ${htmlFiles.length} 个 HTML 文件`);
    
    // 转换为前端需要的格式：{ 'instantiation': '<html>...</html>', 'analogical_transfer': ... }
    const htmlMap: Record<string, string> = {};
    
    htmlFiles.forEach((filename) => {
      // 从文件名提取算子名称 (例如: 01_instantiation.html -> instantiation)
      const match = filename.match(/^\d+_(.+?)(?:_\d+)?\.html$/);
      if (match) {
        const operatorName = match[1];  // instantiation, analogical_transfer, etc.
        const htmlPath = path.join(lessonDir, filename);
        const htmlContent = fs.readFileSync(htmlPath, 'utf-8');
        
        // 使用算子名称作为key，如果已存在则用序号后缀（如instantiation_2）
        let nodeId = operatorName;
        let counter = 2;
        while (htmlMap[nodeId]) {
          nodeId = `${operatorName}_${counter}`;
          counter++;
        }
        
        htmlMap[nodeId] = htmlContent;
        console.log(`  📄 ${filename} -> ${nodeId}`);
      }
    });

    return NextResponse.json({
      success: true,
      htmlComponents: htmlMap
    });

  } catch (error: any) {
    console.error('❌ Failed to fetch HTML components:', error.message);
    return NextResponse.json(
      { error: 'Failed to fetch HTML components', message: error.message },
      { status: 500 }
    );
  }
}
