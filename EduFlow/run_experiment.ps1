# EduFlow 实验快速启动脚本
param(
    [Parameter(Position=0)]
    [ValidateSet("single", "matrix", "list", "baseline")]
    [string]$Mode = "single",
    
    [string]$Node = "test_concept_01",
    [string]$DSL = "v1",
    [string]$Agent = "v2",
    [switch]$Edge
)

Write-Host "`n🔬 EduFlow 对比实验" -ForegroundColor Cyan
Write-Host "=" * 50 -ForegroundColor Gray

switch ($Mode) {
    "single" {
        Write-Host "模式: 单次实验" -ForegroundColor Yellow
        Write-Host "DSL: $DSL, Agent: $Agent, Node: $Node"
        python -m experiments.runner --node $Node --dsl $DSL --agent $Agent
    }
    "matrix" {
        Write-Host "模式: 矩阵实验" -ForegroundColor Yellow
        if ($Edge) {
            python -m experiments.runner --matrix --edge
        } else {
            python -m experiments.runner --matrix
        }
    }
    "list" {
        Write-Host "模式: 列出测试节点" -ForegroundColor Yellow
        python -m experiments.runner --list
    }
    "baseline" {
        Write-Host "模式: 基线测试 (v1+v1 vs v1+v2)" -ForegroundColor Yellow
        Write-Host "`n--- v1 + v1 (原版DSL + 原版Agent) ---" -ForegroundColor Cyan
        python -m experiments.runner --node $Node --dsl v1 --agent v1
        Write-Host "`n--- v1 + v2 (原版DSL + 优化版Agent) ---" -ForegroundColor Cyan
        python -m experiments.runner --node $Node --dsl v1 --agent v2
    }
}

Write-Host "`n✅ 实验完成" -ForegroundColor Green
Write-Host "结果保存在: experiments/results/" -ForegroundColor Gray
