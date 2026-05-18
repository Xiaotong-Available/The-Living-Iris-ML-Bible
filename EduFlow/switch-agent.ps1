# HTML Agent 版本切换脚本（PowerShell）
param(
    [Parameter(Mandatory=$true)]
    [ValidateSet("original", "enhanced", "optimized")]
    [string]$Version
)

$env:HTML_AGENT_VERSION = $Version

Write-Host "`n✅ HTML Agent 版本已切换为: $Version" -ForegroundColor Green

switch ($Version) {
    "original" {
        Write-Host "   📝 使用原版 (24K prompt)" -ForegroundColor Yellow
    }
    "enhanced" {
        Write-Host "   🚀 使用增强版" -ForegroundColor Cyan
    }
    "optimized" {
        Write-Host "   ⭐ 使用优化版 (10K prompt + 质量验证)" -ForegroundColor Green
    }
}

Write-Host "`n⚠️  请重启 EduFlow 服务以使更改生效：" -ForegroundColor Yellow
Write-Host "   Ctrl+C 停止当前服务" -ForegroundColor Gray
Write-Host "   python -m uvicorn app.main:app --reload`n" -ForegroundColor Gray
