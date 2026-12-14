@echo off
setlocal
cd /d "%~dp0"
if exist ".env" (
  for /f "usebackq eol=# tokens=1,* delims==" %%A in (".env") do if not "%%A"=="" set "%%A=%%B"
)
if "%NURIHUB_DB_PATH%"=="" set "NURIHUB_DB_PATH=.\data\nurihub.db"
if "%SERVER_PORT%"=="" set "SERVER_PORT=8080"
if not exist data mkdir data
cd /d "%~dp0frontend"
call npm.cmd run build
if errorlevel 1 exit /b 1
cd /d "%~dp0"
call mvn spring-boot:run
exit /b %errorlevel%
