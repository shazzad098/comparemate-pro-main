import { Device } from './types';

export const mockDevices: Device[] = [
  // Smartphones
  {
    id: 'iphone-15-pro',
    type: 'smartphone',
    manufacturer: 'Apple',
    model: 'iPhone 15 Pro',
    year: 2023,
    releaseDate: '2023-09-22',
    price: 999,
    imageUrl: '/placeholder.svg',
    specs: {
      displayType: 'LTPO Super Retina XDR OLED',
      displaySize: '6.1 inches',
      resolution: '1179 x 2556 pixels',
      chipset: 'Apple A17 Pro (3 nm)',
      cpu: 'Hexa-core',
      ram: '8GB',
      storage: '128GB/256GB/512GB/1TB',
      mainCamera: '48 MP, f/1.8 (wide)',
      frontCamera: '12 MP, f/1.9',
      battery: 'Li-Ion 3274 mAh',
      charging: 'Wired 27W, MagSafe 15W',
      os: 'iOS 17'
    },
    benchmarkScores: {
      geekbenchSingle: 2945,
      geekbenchMulti: 7145,
      antutu: 1650000,
      passmark: 18500
    },
    overallScore: 92
  },
  {
    id: 'samsung-s24-ultra',
    type: 'smartphone',
    manufacturer: 'Samsung',
    model: 'Galaxy S24 Ultra',
    year: 2024,
    releaseDate: '2024-01-17',
    price: 1299,
    imageUrl: '/placeholder.svg',
    specs: {
      displayType: 'Dynamic AMOLED 2X',
      displaySize: '6.8 inches',
      resolution: '1440 x 3120 pixels',
      chipset: 'Snapdragon 8 Gen 3',
      cpu: 'Octa-core',
      ram: '12GB',
      storage: '256GB/512GB/1TB',
      mainCamera: '200 MP, f/1.7 (wide)',
      frontCamera: '12 MP, f/2.2',
      battery: 'Li-Ion 5000 mAh',
      charging: 'Wired 45W, Wireless 15W',
      os: 'Android 14, One UI 6.1'
    },
    benchmarkScores: {
      geekbenchSingle: 2252,
      geekbenchMulti: 7138,
      antutu: 2000000,
      passmark: 17200
    },
    overallScore: 94
  },
  {
    id: 'pixel-8-pro',
    type: 'smartphone',
    manufacturer: 'Google',
    model: 'Pixel 8 Pro',
    year: 2023,
    releaseDate: '2023-10-12',
    price: 999,
    imageUrl: '/placeholder.svg',
    specs: {
      displayType: 'LTPO OLED',
      displaySize: '6.7 inches',
      resolution: '1344 x 2992 pixels',
      chipset: 'Google Tensor G3',
      cpu: 'Nona-core',
      ram: '12GB',
      storage: '128GB/256GB/512GB/1TB',
      mainCamera: '50 MP, f/1.68 (wide)',
      frontCamera: '10.5 MP, f/2.2',
      battery: 'Li-Ion 5050 mAh',
      charging: 'Wired 30W, Wireless 23W',
      os: 'Android 14'
    },
    benchmarkScores: {
      geekbenchSingle: 1736,
      geekbenchMulti: 4923,
      antutu: 1280000,
      passmark: 14800
    },
    overallScore: 88
  },
  // CPUs
  {
    id: 'ryzen-9-7950x',
    type: 'cpu',
    manufacturer: 'AMD',
    model: 'Ryzen 9 7950X',
    year: 2022,
    releaseDate: '2022-09-27',
    price: 549,
    imageUrl: '/placeholder.svg',
    specs: {
      cores: 16,
      threads: 32,
      baseClock: '4.5 GHz',
      boostClock: '5.7 GHz',
      cache: '80 MB',
      tdp: '170W',
      socket: 'AM5',
      process: '5nm',
      architecture: 'Zen 4'
    },
    benchmarkScores: {
      geekbenchSingle: 2275,
      geekbenchMulti: 23186,
      cinebenchSingle: 2025,
      cinebenchMulti: 38648,
      passmark: 63226
    },
    overallScore: 98
  },
  {
    id: 'i9-14900k',
    type: 'cpu',
    manufacturer: 'Intel',
    model: 'Core i9-14900K',
    year: 2023,
    releaseDate: '2023-10-17',
    price: 589,
    imageUrl: '/placeholder.svg',
    specs: {
      cores: 24,
      threads: 32,
      baseClock: '3.2 GHz',
      boostClock: '6.0 GHz',
      cache: '36 MB',
      tdp: '253W',
      socket: 'LGA 1700',
      process: 'Intel 7',
      architecture: 'Raptor Lake Refresh'
    },
    benchmarkScores: {
      geekbenchSingle: 2993,
      geekbenchMulti: 23912,
      cinebenchSingle: 2344,
      cinebenchMulti: 40523,
      passmark: 60153
    },
    overallScore: 96
  },
  {
    id: 'ryzen-7-7800x3d',
    type: 'cpu',
    manufacturer: 'AMD',
    model: 'Ryzen 7 7800X3D',
    year: 2023,
    releaseDate: '2023-04-06',
    price: 449,
    imageUrl: '/placeholder.svg',
    specs: {
      cores: 8,
      threads: 16,
      baseClock: '4.2 GHz',
      boostClock: '5.0 GHz',
      cache: '104 MB',
      tdp: '120W',
      socket: 'AM5',
      process: '5nm',
      architecture: 'Zen 4 + 3D V-Cache'
    },
    benchmarkScores: {
      geekbenchSingle: 2079,
      geekbenchMulti: 13247,
      cinebenchSingle: 1812,
      cinebenchMulti: 18215,
      passmark: 34512
    },
    overallScore: 94
  },
  // GPUs
  {
    id: 'rtx-4090',
    type: 'gpu',
    manufacturer: 'NVIDIA',
    model: 'GeForce RTX 4090',
    year: 2022,
    releaseDate: '2022-10-12',
    price: 1599,
    imageUrl: '/placeholder.svg',
    specs: {
      cudaCores: 16384,
      baseClock: '2.23 GHz',
      boostClock: '2.52 GHz',
      memory: '24 GB',
      memoryType: 'GDDR6X',
      memoryBus: '384-bit',
      tdp: '450W',
      interface: 'PCIe 4.0 x16'
    },
    benchmarkScores: {
      timespy: 36119,
      firestrike: 57955,
      passmark: 39158,
      gfxbench: 14200
    },
    overallScore: 99
  },
  {
    id: 'rtx-4080',
    type: 'gpu',
    manufacturer: 'NVIDIA',
    model: 'GeForce RTX 4080',
    year: 2022,
    releaseDate: '2022-11-16',
    price: 1199,
    imageUrl: '/placeholder.svg',
    specs: {
      cudaCores: 9728,
      baseClock: '2.21 GHz',
      boostClock: '2.51 GHz',
      memory: '16 GB',
      memoryType: 'GDDR6X',
      memoryBus: '256-bit',
      tdp: '320W',
      interface: 'PCIe 4.0 x16'
    },
    benchmarkScores: {
      timespy: 28058,
      firestrike: 47156,
      passmark: 34612,
      gfxbench: 12100
    },
    overallScore: 95
  },
  {
    id: 'rx-7900-xtx',
    type: 'gpu',
    manufacturer: 'AMD',
    model: 'Radeon RX 7900 XTX',
    year: 2022,
    releaseDate: '2022-12-13',
    price: 999,
    imageUrl: '/placeholder.svg',
    specs: {
      streamProcessors: 6144,
      baseClock: '1.9 GHz',
      boostClock: '2.5 GHz',
      memory: '24 GB',
      memoryType: 'GDDR6',
      memoryBus: '384-bit',
      tdp: '355W',
      interface: 'PCIe 4.0 x16'
    },
    benchmarkScores: {
      timespy: 24195,
      firestrike: 44578,
      passmark: 29814,
      gfxbench: 11200
    },
    overallScore: 92
  },
  // RAM
  {
    id: 'corsair-dom-ddr5-6000',
    type: 'ram',
    manufacturer: 'Corsair',
    model: 'Dominator Platinum RGB DDR5-6000',
    year: 2023,
    releaseDate: '2023-03-15',
    price: 219,
    imageUrl: '/placeholder.svg',
    specs: {
      capacity: '32GB (2x16GB)',
      speed: '6000 MHz',
      type: 'DDR5',
      cas: 'CL30',
      voltage: '1.35V',
      formFactor: 'DIMM',
      ecc: false
    },
    benchmarkScores: {
      readSpeed: 89000,
      writeSpeed: 82000,
      latency: 63,
      passmark: 3890
    },
    overallScore: 93
  },
  {
    id: 'gskill-tz5-rgb-6400',
    type: 'ram',
    manufacturer: 'G.Skill',
    model: 'Trident Z5 RGB DDR5-6400',
    year: 2023,
    releaseDate: '2023-05-20',
    price: 249,
    imageUrl: '/placeholder.svg',
    specs: {
      capacity: '32GB (2x16GB)',
      speed: '6400 MHz',
      type: 'DDR5',
      cas: 'CL32',
      voltage: '1.40V',
      formFactor: 'DIMM',
      ecc: false
    },
    benchmarkScores: {
      readSpeed: 95000,
      writeSpeed: 88000,
      latency: 60,
      passmark: 4120
    },
    overallScore: 95
  },
  {
    id: 'kingston-fury-beast-5600',
    type: 'ram',
    manufacturer: 'Kingston',
    model: 'Fury Beast DDR5-5600',
    year: 2023,
    releaseDate: '2023-01-10',
    price: 159,
    imageUrl: '/placeholder.svg',
    specs: {
      capacity: '32GB (2x16GB)',
      speed: '5600 MHz',
      type: 'DDR5',
      cas: 'CL40',
      voltage: '1.25V',
      formFactor: 'DIMM',
      ecc: false
    },
    benchmarkScores: {
      readSpeed: 78000,
      writeSpeed: 72000,
      latency: 71,
      passmark: 3450
    },
    overallScore: 87
  }
];

export const getDeviceById = (id: string): Device | undefined => {
  return mockDevices.find(device => device.id === id);
};

export const getDevicesByType = (type: string): Device[] => {
  return mockDevices.filter(device => device.type === type);
};

export const searchDevices = (query: string): Device[] => {
  const lowerQuery = query.toLowerCase();
  return mockDevices.filter(device => 
    device.model.toLowerCase().includes(lowerQuery) ||
    device.manufacturer.toLowerCase().includes(lowerQuery)
  );
};

export const filterDevices = (options: {
  type?: string;
  manufacturer?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  query?: string;
}): Device[] => {
  return mockDevices.filter(device => {
    if (options.type && device.type !== options.type) return false;
    if (options.manufacturer && device.manufacturer !== options.manufacturer) return false;
    if (options.minPrice && device.price < options.minPrice) return false;
    if (options.maxPrice && device.price > options.maxPrice) return false;
    if (options.minYear && device.year < options.minYear) return false;
    if (options.query) {
      const query = options.query.toLowerCase();
      if (!device.model.toLowerCase().includes(query) && 
          !device.manufacturer.toLowerCase().includes(query)) {
        return false;
      }
    }
    return true;
  });
};

export const getManufacturers = (type?: string): string[] => {
  const devices = type ? getDevicesByType(type) : mockDevices;
  return [...new Set(devices.map(d => d.manufacturer))];
};
