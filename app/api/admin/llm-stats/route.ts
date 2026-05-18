import { NextRequest, NextResponse } from 'next/server';

/**
 * LLM限流器统计信息API
 * GET /api/admin/llm-stats - 获取限流器统计信息
 * POST /api/admin/llm-stats/clear-cache - 清空缓存
 */

export async function GET(req: NextRequest) {
  try {
    // 调用Python后端获取统计信息
    const response = await fetch('http://localhost:8000/api/llm/stats', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch LLM stats');
    }

    const stats = await response.json();

    return NextResponse.json({
      success: true,
      stats,
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('Get LLM stats error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to get LLM statistics', 
        message: error.message 
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = body.action;

    if (action === 'clear_cache') {
      // 调用Python后端清空缓存
      const response = await fetch('http://localhost:8000/api/llm/clear-cache', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to clear cache');
      }

      return NextResponse.json({
        success: true,
        message: 'Cache cleared successfully'
      });
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );

  } catch (error: any) {
    console.error('LLM stats action error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to perform action', 
        message: error.message 
      },
      { status: 500 }
    );
  }
}
