-- 批量修复NodeHtml表中的API URL
-- 将 localhost:8000/8504 替换为 129.204.166.85:8504

-- 查看需要修复的记录数量
SELECT 
    COUNT(*) as total_nodes,
    SUM(CASE WHEN htmlContent LIKE '%localhost:8000%' THEN 1 ELSE 0 END) as has_8000,
    SUM(CASE WHEN htmlContent LIKE '%localhost:8504%' THEN 1 ELSE 0 END) as has_8504
FROM NodeHtml
WHERE htmlContent LIKE '%localhost:%';

-- 执行批量替换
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
   OR htmlContent LIKE '%127.0.0.1:%';

-- 验证修复结果
SELECT 
    COUNT(*) as remaining_localhost
FROM NodeHtml
WHERE htmlContent LIKE '%localhost:%' 
   OR htmlContent LIKE '%127.0.0.1:%';
