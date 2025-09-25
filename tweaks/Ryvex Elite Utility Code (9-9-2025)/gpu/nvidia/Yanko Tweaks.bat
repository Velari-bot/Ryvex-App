Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\Power" /v "LatencyToleranceIdleResiliency" /t REG_DWORD /d "1" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\Power" /v "LatencyToleranceVSyncEnabled" /t REG_DWORD /d "0" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\Power" /v "SleepstudyAccountingEnabled" /t REG_DWORD /d 0 /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\Power" /v "LatencyToleranceDefault" /t REG_DWORD /d "0" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\Power" /v "LatencyToleranceFSVP" /t REG_DWORD /d "0" /f >Nul 2>&1
REM Disable Network Throttling
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile" /v "NetworkThrottlingIndex" /t REG_DWORD /d "10" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile" /v "SystemResponsiveness" /t REG_DWORD /d "10" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile" /v "NoLazyMode" /t REG_DWORD /d "1" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\Windows\Psched" /v "NonBestEffortLimit" /t REG_DWORD /d "0" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\Tcpip\QoS" /v "Do not use NLA" /t REG_SZ /d 1 /f >Nul 2>&1

REM Disable FireWall
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\SharedAccess\Parameters\FirewallPolicy\StandardProfile" /v "EnableFirewall" /t REG_DWORD /d "0" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\SharedAccess\Parameters\FirewallPolicy\PrivateProfile" /v "EnableFirewall" /t REG_DWORD /d "0" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\SharedAccess\Parameters\FirewallPolicy\DomainProfile" /v "EnableFirewall" /t REG_DWORD /d "0" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\SharedAccess\Parameters\FirewallPolicy\PublicProfile" /v "EnableFirewall" /t REG_DWORD /d "0" /f >Nul 2>&1
Netsh AdvFireWall Set AllProfiles State Off >Nul 2>&1

REM Increase Network Priority
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\Tcpip\ServiceProvider" /v "LocalPriority" /t REG_DWORD /d "4" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\Tcpip\ServiceProvider" /v "NetbtPriority" /t REG_DWORD /d "7" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\Tcpip\ServiceProvider" /v "HostsPriority" /t REG_DWORD /d "5" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\Tcpip\ServiceProvider" /v "DnsPriority" /t REG_DWORD /d "6" /f >Nul 2>&1

REM BBR2 Congestion Provider For The Lowest Latency And Highest Throughput
Netsh Int TCP Set Supplemental DataCenterC CongestionProvider=BBR2 >Nul 2>&1
Netsh Int TCP Set Supplemental DataCenter CongestionProvider=BBR2 >Nul 2>&1
Netsh Int TCP Set Supplemental InternetC CongestionProvider=BBR2 >Nul 2>&1
Netsh Int TCP Set Supplemental Internet CongestionProvider=BBR2 >Nul 2>&1
Netsh Int TCP Set Supplemental Compat CongestionProvider=BBR2 >Nul 2>&1
Netsh Int TCP Set Supplemental Custom CongestionProvider=BBR2 >Nul 2>&1

REM Enable Fast Send & Copy Datagram
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\AFD\Parameters" /v "FastSendDatagramThreshold" /t REG_DWORD /d "64000" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\AFD\Parameters" /v "FastCopyReceiveThreshold" /t REG_DWORD /d "64000" /f >Nul 2>&1

REM Decrease Timed To Wait Delay And Increase User Port
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\Tcpip\Parameters" /v TcpTimedWaitDelay /t REG_DWORD /d "30" /f >Nul 2>&1
Reg.exe Add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\Tcpip\Parameters" /v MaxUserPort /t REG_DWORD /d "65534" /f >Nul 2>&1

REM Maximize Port Range
Netsh Int IpV4 Set DynamicPort UDP Start=1025 Num=64511 >Nul 2>&1
Netsh Int IpV4 Set DynamicPort TCP Start=1025 Num=64511 >Nul 2>&1

REM Disable Useless Adapters
Powershell Disable-NetAdapterBinding -Name "*" -ComponentID VMWare_Bridge, MS_Lldp, MS_Lltdio, MS_Implat, MS_TcpIp6, MS_Rspndr, MS_Server, MS_MsClient 

REM Enable Useful Adapter
Powershell Enable-NetAdapterBinding -Name "*" -ComponentID Ms_Pacer

REM Enable Auto-Tuning
Netsh Int Tcp Set Global AutoTuningLevel=Normal >Nul 2>&1

REM Various Netsh Parameters
Netsh Int Tcp Set Global MaxSynReTransmissions=2 >Nul 2>&1
Netsh Int Tcp Set Global InitialRto=2000 >Nul 2>&1
Netsh Int Tcp Set Global Rsc=Disabled >Nul 2>&1