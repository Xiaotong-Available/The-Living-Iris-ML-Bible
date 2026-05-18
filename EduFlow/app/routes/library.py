"""
教案库 API 路由

提供教案库的查询、浏览和访问接口
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import List, Dict, Any, Optional

from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel

# 教案库路径
EDUFLOW_ROOT = Path(__file__).parent.parent.parent
LIBRARY_DIR = EDUFLOW_ROOT / "teaching_outputs" / "lesson_library"
INDEX_FILE = LIBRARY_DIR / "library_index.json"

router = APIRouter(prefix="/library", tags=["教案库"])


# ============================================================================
# 数据模型
# ============================================================================

class LessonSummary(BaseModel):
    """课程摘要信息"""
    id: str
    title: str
    topic: str
    description: str
    learner_profile: Dict[str, Any]
    stats: Dict[str, int]
    created_at: str
    path: str


class LessonDetail(BaseModel):
    """课程详细信息"""
    id: str
    title: str
    topic: str
    description: str
    learner_profile: Dict[str, Any]
    stats: Dict[str, int]
    operators: List[Dict[str, Any]]
    created_at: str
    path: str


class LibraryIndex(BaseModel):
    """教案库索引"""
    version: str
    generated_at: str
    total_lessons: int
    lessons: List[LessonSummary]
    categories: Dict[str, Dict[str, List[str]]]


# ============================================================================
# 辅助函数
# ============================================================================

def _load_index() -> Dict[str, Any]:
    """加载教案库索引"""
    if not INDEX_FILE.exists():
        raise HTTPException(
            status_code=404,
            detail="教案库索引文件不存在，请先运行 _build_library_index.py 生成索引"
        )
    
    with open(INDEX_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)


def _load_lesson_meta(lesson_id: str) -> Dict[str, Any]:
    """加载指定课程的完整元数据"""
    lesson_dir = LIBRARY_DIR / lesson_id
    meta_file = lesson_dir / "meta.json"
    
    if not meta_file.exists():
        raise HTTPException(
            status_code=404,
            detail=f"课程 '{lesson_id}' 不存在或缺少 meta.json"
        )
    
    with open(meta_file, 'r', encoding='utf-8') as f:
        return json.load(f)


# ============================================================================
# API 路由
# ============================================================================

@router.get("/", response_model=LibraryIndex)
async def get_library_index():
    """
    获取教案库索引
    
    返回所有课程的摘要信息和分类
    """
    index = _load_index()
    return index


@router.get("/lessons", response_model=List[LessonSummary])
async def list_lessons(
    major: Optional[str] = None,
    difficulty: Optional[str] = None,
):
    """
    获取课程列表
    
    参数:
    - major: 按专业筛选（如：计算机科学）
    - difficulty: 按难度筛选（如：undergraduate）
    """
    index = _load_index()
    lessons = index['lessons']
    
    # 筛选
    if major:
        lessons = [
            l for l in lessons
            if l.get('learner_profile', {}).get('major') == major
        ]
    
    if difficulty:
        lessons = [
            l for l in lessons
            if l.get('learner_profile', {}).get('difficulty') == difficulty
        ]
    
    return lessons


@router.get("/lessons/{lesson_id}", response_model=LessonDetail)
async def get_lesson_detail(lesson_id: str):
    """
    获取指定课程的详细信息
    
    参数:
    - lesson_id: 课程ID（如：graph_neural_networks）
    """
    index = _load_index()
    
    # 在索引中查找课程
    lesson = next((l for l in index['lessons'] if l['id'] == lesson_id), None)
    
    if not lesson:
        raise HTTPException(
            status_code=404,
            detail=f"课程 '{lesson_id}' 不存在"
        )
    
    return lesson


@router.get("/lessons/{lesson_id}/meta")
async def get_lesson_meta(lesson_id: str):
    """
    获取指定课程的完整元数据（meta.json）
    
    参数:
    - lesson_id: 课程ID
    """
    meta = _load_lesson_meta(lesson_id)
    return meta


@router.get("/lessons/{lesson_id}/html/{filename}")
async def get_lesson_html(lesson_id: str, filename: str):
    """
    获取指定课程的 HTML 文件
    
    参数:
    - lesson_id: 课程ID
    - filename: HTML文件名（如：01_analogical_transfer.html）
    """
    lesson_dir = LIBRARY_DIR / lesson_id
    html_file = lesson_dir / filename
    
    if not html_file.exists() or not html_file.suffix == '.html':
        raise HTTPException(
            status_code=404,
            detail=f"HTML 文件 '{filename}' 不存在"
        )
    
    return FileResponse(
        html_file,
        media_type="text/html",
        headers={
            "Content-Disposition": f"inline; filename={filename}",
            "Cache-Control": "public, max-age=3600"
        }
    )


@router.get("/lessons/{lesson_id}/ir/{filename}")
async def get_lesson_ir(lesson_id: str, filename: str):
    """
    获取指定课程的 IR 文件
    
    参数:
    - lesson_id: 课程ID
    - filename: IR文件名（如：01_analogical_transfer_ir.json）
    """
    lesson_dir = LIBRARY_DIR / lesson_id
    ir_file = lesson_dir / filename
    
    if not ir_file.exists() or not ir_file.suffix == '.json':
        raise HTTPException(
            status_code=404,
            detail=f"IR 文件 '{filename}' 不存在"
        )
    
    with open(ir_file, 'r', encoding='utf-8') as f:
        ir_data = json.load(f)
    
    return ir_data


@router.get("/categories")
async def get_categories():
    """
    获取教案库分类信息
    
    返回按专业和难度分类的课程列表
    """
    index = _load_index()
    return index.get('categories', {})


@router.get("/stats")
async def get_library_stats():
    """
    获取教案库统计信息
    """
    index = _load_index()
    
    total_operators = sum(
        lesson['stats']['total_operators']
        for lesson in index['lessons']
    )
    
    total_html_files = sum(
        lesson['stats']['html_files']
        for lesson in index['lessons']
    )
    
    return {
        "total_lessons": index['total_lessons'],
        "total_operators": total_operators,
        "total_html_files": total_html_files,
        "generated_at": index['generated_at'],
        "version": index['version'],
    }


@router.post("/rebuild-index")
async def rebuild_index():
    """
    重新构建教案库索引
    
    扫描 lesson_library 目录并更新索引文件
    """
    try:
        from app.agents._build_library_index import build_index
        
        index = build_index()
        
        return {
            "success": True,
            "message": "索引重建成功",
            "total_lessons": index['total_lessons'],
            "generated_at": index['generated_at'],
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"索引重建失败: {str(e)}"
        )


__all__ = ["router"]
