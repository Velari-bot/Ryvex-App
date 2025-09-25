@Echo off
Setlocal EnableDelayedExpansion

Echo Enter The Application's Exe Name (E.g., Game.exe):
Set /p AppName=

Echo.
Echo Select Cpu Priority Class:
Echo 1 - Idle (1)
Echo 2 - Below Normal (2)
Echo 3 - Normal (3)
Echo 4 - Above Normal (4)
Echo 5 - High (5)
Echo 6 - Realtime (6)
Set /p CpuChoice=Enter Number (1-6):

:: Io Priority Prompt
Echo.
Echo Select I/O Priority:
Echo 0 - Very Low
Echo 1 - Low
Echo 2 - Normal
Echo 3 - High (Reserved - Usually Not Used)
Set /p IoChoice=Enter Number (0-3):

:: Map Values
Set "CpuPriorityClass=%CpuChoice%"
Set "IoPriority=%IoChoice%"

:: Create Perfoptions Registry Key And Set Values
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\%AppName%\PerfOptions" /v CpuPriorityClass /t REG_DWORD /d %CpuPriorityClass% /f
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\%AppName%\PerfOptions" /v IoPriority /t REG_DWORD /d %IoPriority% /f

REM Set Vesktop To Idle Priority
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\vesktop.exe\PerfOptions" /v "CpuPriorityClass" /t REG_DWORD /d "1" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\vesktop.exe\PerfOptions" /v "IoPriority" /t REG_DWORD /d "0" /f >Nul 2>&1

REM Set Thorium To Idle Priority
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\thorium.exe\PerfOptions" /v "CpuPriorityClass" /t REG_DWORD /d "1" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\thorium.exe\PerfOptions" /v "IoPriority" /t REG_DWORD /d "0" /f >Nul 2>&1

REM Set Spotify To Idle Priority
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\spotify.exe\PerfOptions" /v "CpuPriorityClass" /t REG_DWORD /d "1" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\spotify.exe\PerfOptions" /v "IoPriority" /t REG_DWORD /d "0" /f >Nul 2>&1

REM Set Steam To Idle Priority
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\steam.exe\PerfOptions" /v "CpuPriorityClass" /t REG_DWORD /d "1" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\steam.exe\PerfOptions" /v "IoPriority" /t REG_DWORD /d "0" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\steamwebhelper.exe\PerfOptions" /v "CpuPriorityClass" /t REG_DWORD /d "1" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\steamwebhelper.exe\PerfOptions" /v "IoPriority" /t REG_DWORD /d "0" /f >Nul 2>&1

REM Set Sharex To Idle Priority
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\ShareX.exe\PerfOptions" /v "CpuPriorityClass" /t REG_DWORD /d "1" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\ShareX.exe\PerfOptions" /v "IoPriority" /t REG_DWORD /d "0" /f >Nul 2>&1

REM Set Msiafterburner To Idle Priority
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\MsiAfterburner.exe\PerfOptions" /v "CpuPriorityClass" /t REG_DWORD /d "1" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\MsiAfterburner.exe\PerfOptions" /v "IoPriority" /t REG_DWORD /d "0" /f >Nul 2>&1

Echo.
Echo [✔] CpuPriorityClass And IoPriority Successfully Set For %AppName%.
Pause