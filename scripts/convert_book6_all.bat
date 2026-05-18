@echo off
chcp 65001 >nul
echo ========================================
echo Book6 一键转换工具
echo ========================================
echo.

:: 检查Python是否安装
python --version >nul 2>&1
if errorlevel 1 (
    echo [错误] 未检测到Python，请先安装Python 3.8+
    pause
    exit /b 1
)

echo [步骤1/4] 检查依赖包...
pip show PyPDF2 >nul 2>&1
if errorlevel 1 (
    echo [信息] 正在安装依赖包...
    pip install -r requirements_book6.txt
) else (
    echo [信息] 依赖包已安装
)

echo.
echo [步骤2/4] 提取文本为Markdown...
python convert_book6_to_md.py
if errorlevel 1 (
    echo [错误] 文本提取失败
    pause
    exit /b 1
)

echo.
echo [步骤3/4] 提取图片...
python extract_book6_images.py
if errorlevel 1 (
    echo [错误] 图片提取失败
    pause
    exit /b 1
)

echo.
echo [步骤4/4] 生成报告...
echo ========================================
echo 转换完成！
echo ========================================
echo.
echo Markdown文件位置：..\books\Book6_Markdown\
echo 图片文件位置：..\books\Book6_Images\
echo.
echo 请查看 BOOK6_CONVERSION_GUIDE.md 了解详情
echo.

pause
