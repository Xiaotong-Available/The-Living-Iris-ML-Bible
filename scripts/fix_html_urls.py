#!/usr/bin/env python3
"""
批量修复NodeHtml表中的API URL
将 localhost:8000/8504 替换为 129.204.166.85:8504
"""

import sqlite3
import sys
from pathlib import Path

def fix_html_urls(db_path: str):
    """修复数据库中所有HTML的API URL"""
    
    print(f"🔍 连接数据库: {db_path}\n")
    
    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        
        # 1. 统计需要修复的记录
        print("📊 统计需要修复的记录...")
        cursor.execute("""
            SELECT 
                COUNT(*) as total,
                SUM(CASE WHEN htmlContent LIKE '%localhost:8000%' THEN 1 ELSE 0 END) as has_8000,
                SUM(CASE WHEN htmlContent LIKE '%localhost:8504%' THEN 1 ELSE 0 END) as has_8504,
                SUM(CASE WHEN htmlContent LIKE '%127.0.0.1:%' THEN 1 ELSE 0 END) as has_127
            FROM NodeHtml
            WHERE htmlContent LIKE '%localhost:%' OR htmlContent LIKE '%127.0.0.1:%'
        """)
        
        result = cursor.fetchone()
        total, has_8000, has_8504, has_127 = result
        
        print(f"  总记录数: {total}")
        print(f"  包含 localhost:8000: {has_8000}")
        print(f"  包含 localhost:8504: {has_8504}")
        print(f"  包含 127.0.0.1:*: {has_127}\n")
        
        if total == 0:
            print("✅ 没有需要修复的记录")
            return
        
        # 2. 执行批量替换
        print(f"🔧 开始修复 {total} 条记录...\n")
        
        cursor.execute("""
            UPDATE NodeHtml
            SET htmlContent = REPLACE(
                REPLACE(
                    REPLACE(
                        REPLACE(
                            htmlContent,
                            'http://localhost:8000', 'http://129.204.166.85:8504'
                        ),
                        'http://localhost:8504', 'http://129.204.166.85:8504'
                    ),
                    'http://127.0.0.1:8000', 'http://129.204.166.85:8504'
                ),
                'http://127.0.0.1:8504', 'http://129.204.166.85:8504'
            )
            WHERE htmlContent LIKE '%localhost:%' 
               OR htmlContent LIKE '%127.0.0.1:%'
        """)
        
        updated_count = cursor.rowcount
        conn.commit()
        
        # 3. 验证修复结果
        print("✅ 修复完成，验证结果...\n")
        cursor.execute("""
            SELECT COUNT(*)
            FROM NodeHtml
            WHERE htmlContent LIKE '%localhost:%' 
               OR htmlContent LIKE '%127.0.0.1:%'
        """)
        
        remaining = cursor.fetchone()[0]
        
        print("📊 修复结果:")
        print(f"  已更新: {updated_count} 条记录")
        print(f"  剩余未修复: {remaining} 条记录")
        
        if remaining == 0:
            print("\n✅ 所有教案的API地址已成功更新为: http://129.204.166.85:8504")
            print("   旧教案的AI导师对话功能现在应该可以正常使用了")
        else:
            print(f"\n⚠️  警告: 仍有 {remaining} 条记录包含本地地址")
        
    except sqlite3.Error as e:
        print(f"❌ 数据库错误: {e}")
        sys.exit(1)
    finally:
        if conn:
            conn.close()

if __name__ == "__main__":
    # 默认数据库路径
    db_path = "prisma/dev.db"
    
    if len(sys.argv) > 1:
        db_path = sys.argv[1]
    
    if not Path(db_path).exists():
        print(f"❌ 数据库文件不存在: {db_path}")
        print(f"   用法: python3 {sys.argv[0]} [数据库路径]")
        sys.exit(1)
    
    print("⚠️  警告: 此脚本将批量修改数据库中的HTML内容")
    print("   将 localhost:8000/8504 替换为 129.204.166.85:8504\n")
    
    fix_html_urls(db_path)
