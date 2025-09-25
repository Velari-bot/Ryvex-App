import { Tweak } from '../components/TweakCard';

export const tweaksData: Tweak[] = [
  // System Tweaks - FREE TIER
  {
    id: 'disable-game-dvr',
    title: 'Disable Game DVR',
    description: 'Disables Windows Game DVR which can cause frame drops and input lag during gaming.',
    category: 'system',
    isPro: false,
    risk: 'low',
    filePath: 'Windows/disable Xbox Game Bar, Game DVR, Game Mode - Copy.txt'
  },
  {
    id: 'disable-fullscreen-optimization',
    title: 'Disable Fullscreen Optimization',
    description: 'Prevents Windows from interfering with fullscreen games, improving performance and reducing stuttering.',
    category: 'system',
    isPro: false,
    risk: 'low',
    filePath: 'Windows/disable fso.txt'
  },
  {
    id: 'disable-fast-startup',
    title: 'Disable Fast Startup',
    description: 'Disables Windows Fast Startup to prevent driver conflicts and improve system stability.',
    category: 'system',
    isPro: false,
    risk: 'low',
    filePath: 'Windows/disable fast startupo.txt'
  },
  {
    id: 'disable-windows-tips',
    title: 'Disable Windows Tips',
    description: 'Disables Windows tips and suggestions to reduce background processes.',
    category: 'system',
    isPro: false,
    risk: 'low',
    filePath: 'misc/DisableWindowsTips.bat'
  },
  {
    id: 'disable-error-reporting',
    title: 'Disable Error Reporting',
    description: 'Disables Windows Error Reporting to reduce background overhead.',
    category: 'system',
    isPro: false,
    risk: 'low',
    filePath: 'Windows/disable error reporting.txt'
  },

  // System Tweaks - PREMIUM TIER
  {
    id: 'disable-windows-defender',
    title: 'Optimize Windows Defender',
    description: 'Configures Windows Defender to exclude game directories and reduce real-time scanning impact.',
    category: 'system',
    isPro: true,
    risk: 'medium',
    filePath: 'Windows/debloat defender.txt'
  },
  {
    id: 'disable-telemetry',
    title: 'Disable Telemetry',
    description: 'Removes Windows telemetry and data collection to improve performance and privacy.',
    category: 'system',
    isPro: true,
    risk: 'medium',
    filePath: 'Windows/telemetry delete.txt'
  },
  {
    id: 'system-responsiveness',
    title: 'System Responsiveness',
    description: 'Optimizes system responsiveness for foreground applications and gaming.',
    category: 'system',
    isPro: true,
    risk: 'medium',
    filePath: 'Windows/system responsiveness.txt'
  },
  {
    id: 'resource-policy-optimization',
    title: 'Resource Policy Optimization',
    description: 'Sets optimal resource policies for gaming performance and system responsiveness.',
    category: 'system',
    isPro: true,
    risk: 'high',
    filePath: 'Windows/set correct resource policys.txt'
  },

  // CPU Tweaks - FREE TIER
  {
    id: 'disable-core-parking',
    title: 'Disable Core Parking',
    description: 'Disables CPU core parking to ensure all cores are available for gaming.',
    category: 'system',
    isPro: false,
    risk: 'low',
    filePath: 'cpu/disable core parking.txt'
  },
  {
    id: 'disable-cpu-power-throttling',
    title: 'Disable CPU Power Throttling',
    description: 'Prevents Windows from throttling CPU performance during gaming.',
    category: 'system',
    isPro: false,
    risk: 'low',
    filePath: 'cpu/disable cpu power throttling.txt'
  },
  {
    id: 'disable-idle-states',
    title: 'Disable CPU Idle States',
    description: 'Disables CPU idle states to maintain consistent performance.',
    category: 'system',
    isPro: false,
    risk: 'low',
    filePath: 'cpu/disable idle states.txt'
  },

  // CPU Tweaks - PREMIUM TIER
  {
    id: 'optimize-cstates',
    title: 'Optimize C-States',
    description: 'Advanced CPU C-state optimization for maximum performance.',
    category: 'system',
    isPro: true,
    risk: 'high',
    filePath: 'cpu/optimize cstates pretty much.txt'
  },
  {
    id: 'cpu-experimental',
    title: 'CPU Experimental Tweaks',
    description: 'Experimental CPU optimizations for advanced users seeking maximum performance.',
    category: 'system',
    isPro: true,
    risk: 'high',
    filePath: 'extras ;)/cpu experimental.reg'
  },
  {
    id: 'disable-smt',
    title: 'Disable SMT/Hyperthreading',
    description: 'Disables simultaneous multithreading for reduced latency in competitive gaming.',
    category: 'system',
    isPro: true,
    risk: 'high',
    filePath: 'cpu/disable smt.txt'
  },
  {
    id: 'processor-power-hint',
    title: 'Processor Power Hint Override',
    description: 'Advanced processor power management for optimal gaming performance.',
    category: 'system',
    isPro: true,
    risk: 'medium',
    filePath: 'cpu/processor power hint override.txt'
  },

  // GPU Tweaks - FREE TIER
  {
    id: 'enable-hags',
    title: 'Enable Hardware GPU Scheduling',
    description: 'Enables hardware-accelerated GPU scheduling for improved frame pacing.',
    category: 'fps',
    isPro: false,
    risk: 'low',
    filePath: 'gpu/general/enable hags.txt'
  },
  {
    id: 'disable-mpo',
    title: 'Disable Multi-Plane Overlay',
    description: 'Disables MPO to prevent display issues and improve compatibility.',
    category: 'fps',
    isPro: false,
    risk: 'low',
    filePath: 'gpu/general/disable mpo.txt'
  },

  // GPU Tweaks - PREMIUM TIER
  {
    id: 'nvidia-video-memory',
    title: 'Increase Video Memory Allocation',
    description: 'Increases video memory allocation for better gaming performance.',
    category: 'fps',
    isPro: true,
    risk: 'medium',
    filePath: 'gpu/nvidia/increase video memory allocation for gaming.txt'
  },
  {
    id: 'nvidia-disable-filters',
    title: 'Disable NVIDIA Filters',
    description: 'Disables all NVIDIA filters for maximum performance.',
    category: 'fps',
    isPro: true,
    risk: 'medium',
    filePath: 'gpu/nvidia/disable all filters for nvidia.txt'
  },
  {
    id: 'force-vram-allocation',
    title: 'Force VRAM Allocation',
    description: 'Forces continuous memory allocation to VRAM for better performance.',
    category: 'fps',
    isPro: true,
    risk: 'high',
    filePath: 'gpu/general/force continus memory allocation to vram.txt'
  },

  // Memory Tweaks - FREE TIER
  {
    id: 'disable-mem-compression',
    title: 'Disable Memory Compression',
    description: 'Disables Windows memory compression to free up CPU cycles.',
    category: 'fps',
    isPro: false,
    risk: 'low',
    filePath: 'memory/disable mem compression.txt'
  },
  {
    id: 'disable-paging-executive',
    title: 'Disable Paging Executive',
    description: 'Keeps kernel code in physical memory for better performance.',
    category: 'fps',
    isPro: false,
    risk: 'low',
    filePath: 'memory/disable paging executive.txt'
  },

  // Memory Tweaks - PREMIUM TIER
  {
    id: 'memory-32gb-tweak',
    title: '32GB Memory Optimization',
    description: 'Optimizes page file settings for systems with 32GB+ RAM.',
    category: 'advanced',
    isPro: true,
    risk: 'medium',
    filePath: 'memory/32gb tweak.txt'
  },
  {
    id: 'enable-large-sys-cache',
    title: 'Enable Large System Cache',
    description: 'Enables large system cache for better file system performance.',
    category: 'advanced',
    isPro: true,
    risk: 'high',
    filePath: 'memory/enable large sys cache.txt'
  },
  {
    id: 'prioritize-memory-allocation',
    title: 'Prioritize Memory Allocation',
    description: 'Prioritizes memory allocation for foreground applications.',
    category: 'advanced',
    isPro: true,
    risk: 'high',
    filePath: 'memory/prioritize memory allocation.txt'
  },

  // Power Tweaks - FREE TIER
  {
    id: 'disable-hibernation',
    title: 'Disable Hibernation',
    description: 'Disables hibernation to free up disk space and improve performance.',
    category: 'system',
    isPro: false,
    risk: 'low',
    filePath: 'misc/DisableHibernation.bat'
  },
  {
    id: 'disable-power-throttling',
    title: 'Disable Power Throttling',
    description: 'Disables power throttling to maintain consistent performance.',
    category: 'system',
    isPro: false,
    risk: 'low',
    filePath: 'power/disable power throttling.txt'
  },

  // Power Tweaks - PREMIUM TIER
  {
    id: 'ryvex-premium-power',
    title: 'Ryvex Premium Power Profile',
    description: 'Advanced power profile optimized for maximum gaming performance.',
    category: 'advanced',
    isPro: true,
    risk: 'high',
    filePath: 'power/RyvexPremium.pow'
  },
  {
    id: 'aggressive-boost',
    title: 'Aggressive CPU Boost',
    description: 'Sets CPU boost to aggressive mode for maximum performance.',
    category: 'advanced',
    isPro: true,
    risk: 'high',
    filePath: 'power/set boost to agressive.txt'
  },

  // Network Tweaks - FREE TIER
  {
    id: 'tcp-optimizer',
    title: 'TCP/IP Optimization',
    description: 'Optimizes TCP/IP settings for better network performance and reduced latency.',
    category: 'network',
    isPro: false,
    risk: 'low'
  },
  {
    id: 'dns-optimization',
    title: 'DNS Optimization',
    description: 'Configures DNS settings for faster domain resolution and improved connection stability.',
    category: 'network',
    isPro: false,
    risk: 'low'
  },

  // Network Tweaks - PREMIUM TIER
  {
    id: 'disable-nagle-algorithm',
    title: 'Disable Nagle Algorithm',
    description: 'Disables Nagle algorithm for reduced network latency in real-time gaming.',
    category: 'network',
    isPro: true,
    risk: 'medium'
  },
  {
    id: 'network-adapter-tweaks',
    title: 'Network Adapter Tweaks',
    description: 'Advanced network adapter optimizations for competitive gaming and streaming.',
    category: 'network',
    isPro: true,
    risk: 'medium'
  },

  // Advanced Tweaks - PREMIUM TIER
  {
    id: 'disable-spectre-meltdown',
    title: 'Disable Spectre/Meltdown Mitigations',
    description: 'Disables CPU security mitigations for maximum performance (security risk).',
    category: 'advanced',
    isPro: true,
    risk: 'high',
    filePath: 'memory/disable spectre meltdown.txt'
  },
  {
    id: 'kernel-tweaks',
    title: 'Kernel-Level Optimizations',
    description: 'Low-level system tweaks that modify kernel behavior for ultimate gaming performance.',
    category: 'advanced',
    isPro: true,
    risk: 'high'
  },
  {
    id: 'interrupt-optimization',
    title: 'Interrupt & DPC Optimization',
    description: 'Optimizes system interrupts and deferred procedure calls for reduced input lag.',
    category: 'advanced',
    isPro: true,
    risk: 'high',
    filePath: 'cpu/enable interrupt steering .txt'
  },

  // Debloat Tweaks - PREMIUM TIER
  {
    id: 'uninstall-preinstalled-apps',
    title: 'Uninstall Pre-installed Apps',
    description: 'Removes unnecessary Windows pre-installed applications to free up resources.',
    category: 'advanced',
    isPro: true,
    risk: 'medium',
    filePath: 'debloat/Uninstall_Pre-Installed_Apps.bat'
  },
  {
    id: 'device-cleanup',
    title: 'Device Cleanup',
    description: 'Advanced device cleanup utility to remove unnecessary drivers and components.',
    category: 'advanced',
    isPro: true,
    risk: 'high',
    filePath: 'debloat/DeviceCleanup.exe'
  }
];

export const getTweaksByCategory = (category: string): Tweak[] => {
  return tweaksData.filter(tweak => tweak.category === category);
};

export const getTweakById = (id: string): Tweak | undefined => {
  return tweaksData.find(tweak => tweak.id === id);
};
