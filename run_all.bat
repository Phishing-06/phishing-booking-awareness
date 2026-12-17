@echo off
REM I made this file so the whole analysis runs with one double-click on Windows.
REM It uses the project's own Python (.venv) if it exists, otherwise the normal one.
cd /d "%~dp0"
echo ============================================
echo   Phishing booking analysis - run all steps
echo ============================================
echo.

if exist ".venv\Scripts\python.exe" (
    set PY=.venv\Scripts\python.exe
) else (
    set PY=py
)

REM I install anything missing first. This is quick if everything is already there.
%PY% -m pip install -q -r requirements.txt ipykernel nbconvert
%PY% run_all.py

echo.
pause
