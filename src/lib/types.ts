export type DeviceType = 'smartphone' | 'cpu' | 'gpu' | 'ram';

export interface BenchmarkScores {
  geekbenchSingle?: number;
  geekbenchMulti?: number;
  passmark?: number;
  antutu?: number;
  cinebenchSingle?: number;
  cinebenchMulti?: number;
  gfxbench?: number;
  timespy?: number;
  firestrike?: number;
  readSpeed?: number;
  writeSpeed?: number;
  latency?: number;
}

export interface SmartphoneSpecs {
  displayType: string;
  displaySize: string;
  resolution: string;
  chipset: string;
  cpu: string;
  ram: string;
  storage: string;
  mainCamera: string;
  frontCamera: string;
  battery: string;
  charging: string;
  os: string;
}

export interface CPUSpecs {
  cores: number;
  threads: number;
  baseClock: string;
  boostClock: string;
  cache: string;
  tdp: string;
  socket: string;
  process: string;
  architecture: string;
}

export interface GPUSpecs {
  cudaCores?: number;
  streamProcessors?: number;
  baseClock: string;
  boostClock: string;
  memory: string;
  memoryType: string;
  memoryBus: string;
  tdp: string;
  interface: string;
}

export interface RAMSpecs {
  capacity: string;
  speed: string;
  type: string;
  cas: string;
  voltage: string;
  formFactor: string;
  ecc: boolean;
}

export type DeviceSpecs = SmartphoneSpecs | CPUSpecs | GPUSpecs | RAMSpecs;

export interface Device {
  id: string;
  type: DeviceType;
  manufacturer: string;
  model: string;
  year: number;
  releaseDate: string;
  price: number;
  imageUrl: string;
  specs: DeviceSpecs;
  benchmarkScores: BenchmarkScores;
  overallScore: number;
  sourceUrl?: string;
}

// ComparisonResult is now exported from comparison.ts

export interface FilterOptions {
  type?: DeviceType;
  manufacturer?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  query?: string;
}
