@echo off
chcp 65001 >nul
echo ========================================================
echo 正在将 main 分支的作品内容同步到 retro-windows 分支
echo （仅同步 projects-data.js 与作品素材，不覆盖网页风格）
echo ========================================================

set "GIT_EXE=git"
where git >nul 2>nul
if errorlevel 1 (
    for /d %%D in ("%LOCALAPPDATA%\GitHubDesktop\app-*") do (
        if exist "%%D\resources\app\git\cmd\git.exe" set "GIT_EXE=%%D\resources\app\git\cmd\git.exe"
    )
)

cd /d "%~dp0"
"%GIT_EXE%" checkout retro-windows
if errorlevel 1 goto :err

"%GIT_EXE%" checkout main -- projects-data.js 3D Background CHARACTER FACE illustration scene storyboard work
if errorlevel 1 goto :err

"%GIT_EXE%" add projects-data.js 3D Background CHARACTER FACE illustration scene storyboard work
"%GIT_EXE%" commit -m "chore: 同步 main 分支作品内容 (保留复古风格)"
echo.
echo [完成] 已将 main 的作品数据与素材同步到 retro-windows！
echo 如需上传到 GitHub，请在 GitHub Desktop 点击 Push 即可。
pause
exit /b 0

:err
echo.
echo [失败] 同步出错，请确认当前分支没有未提交的修改后重试。
pause
exit /b 1
