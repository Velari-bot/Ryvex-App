export interface ElectronAPI {
  store: {
    get: (key: string) => Promise<any>;
    set: (key: string, value: any) => Promise<void>;
    delete: (key: string) => Promise<void>;
  };
  executeTweak: (tweakId: string, tweakData: any) => Promise<{ success: boolean; message: string }>;
  getSystemInfo: () => Promise<{
    platform: string;
    arch: string;
    release: string;
    totalMemory: number;
    freeMemory: number;
    usedMemory: number;
    memoryUsagePercent: number;
    memoryUsageGB: string;
    totalMemoryGB: string;
    cpuUsagePercent: number;
    cpuCount: number;
    cpuModel: string;
    loadAverage: number[];
    uptime: number;
  }>;
  getDiskInfo: () => Promise<{
    totalGB: string;
    usedGB: string;
    freeGB: string;
    usagePercent: number;
  }>;
  getGpuInfo: () => Promise<{
    gpuUsagePercent: number;
    gpuName: string;
    gpuMemory: string;
  }>;
  window: {
    minimize: () => Promise<void>;
    maximize: () => Promise<void>;
    close: () => Promise<void>;
    isMaximized: () => Promise<boolean>;
  };
  openExternalLink: (url: string) => Promise<{ success: boolean; error?: string }>;
  executeMultipleTweaks: (tweakIds: string[]) => Promise<Array<{ tweakId: string; success: boolean; message?: string; error?: string }>>;
  platform: string;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
