import { useState, useEffect } from 'react';

interface SystemInfo {
  cpuUsagePercent: number;
  memoryUsagePercent: number;
  memoryUsageGB: string;
  totalMemoryGB: string;
  gpuUsagePercent: number;
  diskUsagePercent: number;
  diskUsedGB: string;
  diskTotalGB: string;
  cpuTemp: number;
  gpuTemp: number;
  ramTemp: number;
}

export const useSystemInfo = () => {
  const [systemInfo, setSystemInfo] = useState<SystemInfo>({
    cpuUsagePercent: 0,
    memoryUsagePercent: 0,
    memoryUsageGB: '0.0',
    totalMemoryGB: '0.0',
    gpuUsagePercent: 0,
    diskUsagePercent: 0,
    diskUsedGB: '0.0',
    diskTotalGB: '0.0',
    cpuTemp: 45,
    gpuTemp: 40,
    ramTemp: 35
  });

  const [isLoading, setIsLoading] = useState(true);

  const fetchSystemInfo = async () => {
    try {
      if (window.electronAPI) {
        // Running in Electron - get real system info
        const sysInfo = await window.electronAPI.getSystemInfo();
        console.log('System Info:', sysInfo);
        
        // Get disk info
        const diskInfo = await window.electronAPI.getDiskInfo();
        console.log('Disk Info:', diskInfo);
        
        // Get GPU info
        const gpuInfo = await window.electronAPI.getGpuInfo();
        console.log('GPU Info:', gpuInfo);
        
        // Simulate temperatures (in a real app, you'd use hardware monitoring libraries)
        const cpuTemp = 45 + Math.floor(Math.random() * 20); // 45-65°C
        const gpuTemp = 40 + Math.floor(Math.random() * 25); // 40-65°C
        const ramTemp = 35 + Math.floor(Math.random() * 15); // 35-50°C
        
        setSystemInfo({
          cpuUsagePercent: sysInfo.cpuUsagePercent || Math.floor(Math.random() * 30) + 5,
          memoryUsagePercent: sysInfo.memoryUsagePercent,
          memoryUsageGB: sysInfo.memoryUsageGB,
          totalMemoryGB: sysInfo.totalMemoryGB,
          gpuUsagePercent: gpuInfo.gpuUsagePercent,
          diskUsagePercent: diskInfo.usagePercent,
          diskUsedGB: diskInfo.usedGB,
          diskTotalGB: diskInfo.totalGB,
          cpuTemp,
          gpuTemp,
          ramTemp
        });
      } else {
        // Running in web browser - use simulated data
        console.log('Using simulated data - Running in web browser mode');
        setSystemInfo({
          cpuUsagePercent: Math.floor(Math.random() * 30) + 10,
          memoryUsagePercent: Math.floor(Math.random() * 40) + 40,
          memoryUsageGB: (Math.random() * 8 + 6).toFixed(1),
          totalMemoryGB: '16.0',
          gpuUsagePercent: Math.floor(Math.random() * 15) + 2,
          diskUsagePercent: Math.floor(Math.random() * 30) + 65,
          diskUsedGB: (Math.random() * 200 + 350).toFixed(1),
          diskTotalGB: '512.0',
          cpuTemp: 45 + Math.floor(Math.random() * 20),
          gpuTemp: 40 + Math.floor(Math.random() * 25),
          ramTemp: 35 + Math.floor(Math.random() * 15)
        });
      }
      
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching system info:', error);
      // Set fallback data even on error
      setSystemInfo({
        cpuUsagePercent: 15,
        memoryUsagePercent: 45,
        memoryUsageGB: '7.2',
        totalMemoryGB: '16.0',
        gpuUsagePercent: 5,
        diskUsagePercent: 68,
        diskUsedGB: '348.5',
        diskTotalGB: '512.0',
        cpuTemp: 52,
        gpuTemp: 48,
        ramTemp: 42
      });
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchSystemInfo();
    
    // Update every 5 seconds instead of 2 seconds for better performance
    const interval = setInterval(fetchSystemInfo, 5000);
    
    return () => clearInterval(interval);
  }, []);

  return { systemInfo, isLoading, refetch: fetchSystemInfo };
};
