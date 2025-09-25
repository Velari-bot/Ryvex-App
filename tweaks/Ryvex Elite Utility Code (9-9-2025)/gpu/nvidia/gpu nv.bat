@Echo Off
SetLocal EnableDelayedExpansion
Title Nvidia GPU DWords 2025
Set Version=1.0
Color 0B

REM Check If The Script Is Running As Administrator
OpenFiles >Nul 2>&1
If %ErrorLevel% NEQ 0 (
    Echo This Script Needs To Be Run As Administrator.
    Echo Restarting Script As Administrator...
    Timeout /T 2 /NoBreak >Nul 2>&1
    PowerShell -Command "Start-Process Cmd -ArgumentList '/c %~s0' -Verb RunAs"
    Exit
)

REM GPU Detection Phase
For /F "Tokens=2 Delims==" %%G In ('Wmic Path Win32_VideoController Get Name /Format:List ^| Find "="') Do (
    Set GPUName=%%G
    Echo GPU Detected: !GPUName!
    Set GPUFound=1
    Goto :FindDriver
    )

:FindDriver
For /F %%I In ('Wmic Path Win32_VideoController Get PNPDeviceID ^| FindStr /L "PCI\VEN_"') Do (
    For /F "Tokens=3" %%A In ('Reg Query "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Enum\%%I" /V "Driver"') Do (
    For /F %%J In ('Echo %%A ^| FindStr "{"') Do (
    Set DriverPath=%%J
    Echo Driver Path Found: !DriverPath!
    If !GPUName! EQU NVIDIA Goto :NVIDIA
    )
    )
)

If Not Defined DriverPath (
    Echo Error: Driver Path Not Found.
    Pause
    Exit /B
)

REM Power Gating
Reg.exe Add "HKEY_LOCAL_MACHINE\System\CurrentControlSet\Control\Class\!DriverPath!" /v "RMElcg" /T REG_DWORD /d "1431655765" /f >Nul 2>&1	
Reg.exe Add "HKEY_LOCAL_MACHINE\System\CurrentControlSet\Control\Class\!DriverPath!" /v "RMBlcg" /T REG_DWORD /d "286331153" /f >Nul 2>&1	
Reg.exe Add "HKEY_LOCAL_MACHINE\System\CurrentControlSet\Control\Class\!DriverPath!" /v "RMSlcg" /T REG_DWORD /d "262131" /f >Nul 2>&1	
Reg.exe Add "HKEY_LOCAL_MACHINE\System\CurrentControlSet\Control\Class\!DriverPath!" /v "RMElpg" /T REG_DWORD /d "4095" /f >Nul 2>&1	
Reg.exe Add "HKEY_LOCAL_MACHINE\System\CurrentControlSet\Control\Class\!DriverPath!" /v "RMFspg" /T REG_DWORD /d "15" /f >Nul 2>&1	

REM Pstates
Reg.exe Add "HKEY_LOCAL_MACHINE\System\CurrentControlSet\Control\Class\!DriverPath!" /v "DisableDynamicPstate" /T REG_DWORD /d "1" /f >Nul 2>&1	
Reg.exe Add "HKEY_LOCAL_MACHINE\System\CurrentControlSet\Control\Class\!DriverPath!" /v "DisableAsyncPstates" /T REG_DWORD /d "1" /f >Nul 2>&1	