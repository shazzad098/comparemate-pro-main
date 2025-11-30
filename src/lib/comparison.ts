import { Device, DeviceType, BenchmarkScores } from './types';

export interface ComparisonResult {
  devices: Device[];
  metrics: string[];
  normalizedValues: Record<string, Record<string, number>>;
  compositeScores: Record<string, number>;
  weights: Record<string, number>;
  normalizeMethod: 'minmax' | 'zscore';
}

type MetricConfig = {
  key: keyof BenchmarkScores;
  label: string;
  higherBetter: boolean;
  defaultWeight: number;
};

export const metricConfigs: Record<DeviceType, MetricConfig[]> = {
  smartphone: [
    { key: 'geekbenchSingle', label: 'Single-Core', higherBetter: true, defaultWeight: 0.25 },
    { key: 'geekbenchMulti', label: 'Multi-Core', higherBetter: true, defaultWeight: 0.25 },
    { key: 'antutu', label: 'AnTuTu', higherBetter: true, defaultWeight: 0.3 },
    { key: 'passmark', label: 'PassMark', higherBetter: true, defaultWeight: 0.2 }
  ],
  cpu: [
    { key: 'geekbenchSingle', label: 'Single-Core', higherBetter: true, defaultWeight: 0.2 },
    { key: 'geekbenchMulti', label: 'Multi-Core', higherBetter: true, defaultWeight: 0.25 },
    { key: 'cinebenchSingle', label: 'Cinebench Single', higherBetter: true, defaultWeight: 0.15 },
    { key: 'cinebenchMulti', label: 'Cinebench Multi', higherBetter: true, defaultWeight: 0.25 },
    { key: 'passmark', label: 'PassMark', higherBetter: true, defaultWeight: 0.15 }
  ],
  gpu: [
    { key: 'timespy', label: 'TimeSpy', higherBetter: true, defaultWeight: 0.35 },
    { key: 'firestrike', label: 'FireStrike', higherBetter: true, defaultWeight: 0.3 },
    { key: 'passmark', label: 'PassMark', higherBetter: true, defaultWeight: 0.2 },
    { key: 'gfxbench', label: 'GFXBench', higherBetter: true, defaultWeight: 0.15 }
  ],
  ram: [
    { key: 'readSpeed', label: 'Read Speed', higherBetter: true, defaultWeight: 0.3 },
    { key: 'writeSpeed', label: 'Write Speed', higherBetter: true, defaultWeight: 0.3 },
    { key: 'latency', label: 'Latency', higherBetter: false, defaultWeight: 0.25 },
    { key: 'passmark', label: 'PassMark', higherBetter: true, defaultWeight: 0.15 }
  ]
};

export const getMetricsForType = (type: DeviceType): MetricConfig[] => {
  return metricConfigs[type] || [];
};

export const normalizeMinMax = (values: number[], higherBetter: boolean): number[] => {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min;
  
  if (range === 0) return values.map(() => 0.5);
  
  return values.map(v => {
    const normalized = (v - min) / range;
    return higherBetter ? normalized : 1 - normalized;
  });
};

export const normalizeZScore = (values: number[], higherBetter: boolean): number[] => {
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / values.length;
  const std = Math.sqrt(variance);
  
  if (std === 0) return values.map(() => 0.5);
  
  const zScores = values.map(v => (v - mean) / std);
  
  // Convert z-scores to 0-1 range using sigmoid-like transformation
  const normalized = zScores.map(z => 1 / (1 + Math.exp(-z)));
  
  return higherBetter ? normalized : normalized.map(n => 1 - n);
};

export const compareDevices = (
  devices: Device[],
  selectedMetrics?: string[],
  weights?: Record<string, number>,
  normalizeMethod: 'minmax' | 'zscore' = 'minmax'
): ComparisonResult => {
  if (devices.length < 2) {
    throw new Error('Need at least 2 devices to compare');
  }

  // Ensure all devices are same type
  const type = devices[0].type;
  if (!devices.every(d => d.type === type)) {
    throw new Error('All devices must be of the same type');
  }

  const metrics = getMetricsForType(type);
  const metricsToUse = selectedMetrics 
    ? metrics.filter(m => selectedMetrics.includes(m.key))
    : metrics;

  const normalizedValues: Record<string, Record<string, number>> = {};
  const compositeScores: Record<string, number> = {};
  
  // Calculate normalized values for each metric
  metricsToUse.forEach(metric => {
    const values = devices.map(d => d.benchmarkScores[metric.key] || 0);
    const normalized = normalizeMethod === 'minmax' 
      ? normalizeMinMax(values, metric.higherBetter)
      : normalizeZScore(values, metric.higherBetter);
    
    devices.forEach((device, i) => {
      if (!normalizedValues[device.id]) {
        normalizedValues[device.id] = {};
      }
      normalizedValues[device.id][metric.key] = normalized[i];
    });
  });

  // Calculate price score (lower is better)
  const prices = devices.map(d => d.price);
  const normalizedPrices = normalizeMinMax(prices, false);
  devices.forEach((device, i) => {
    normalizedValues[device.id]['priceScore'] = normalizedPrices[i];
  });

  // Build weights object
  const finalWeights: Record<string, number> = {};
  const totalMetricWeight = 0.85; // 85% for performance metrics
  const priceWeight = 0.15; // 15% for price
  
  metricsToUse.forEach(metric => {
    finalWeights[metric.key] = weights?.[metric.key] ?? (metric.defaultWeight * totalMetricWeight);
  });
  finalWeights['priceScore'] = priceWeight;

  // Normalize weights to sum to 1
  const weightSum = Object.values(finalWeights).reduce((a, b) => a + b, 0);
  Object.keys(finalWeights).forEach(key => {
    finalWeights[key] /= weightSum;
  });

  // Calculate composite scores
  devices.forEach(device => {
    let score = 0;
    Object.entries(finalWeights).forEach(([key, weight]) => {
      score += (normalizedValues[device.id][key] || 0) * weight;
    });
    compositeScores[device.id] = Math.round(score * 100);
  });

  return {
    devices,
    metrics: metricsToUse.map(m => m.key),
    normalizedValues,
    compositeScores,
    weights: finalWeights,
    normalizeMethod
  };
};

export const getChartData = (result: ComparisonResult) => {
  const { devices, metrics, normalizedValues } = result;
  const metricConfigs = getMetricsForType(devices[0].type);
  
  // Radar chart data
  const radarData = metrics.map(metric => {
    const config = metricConfigs.find(m => m.key === metric);
    const dataPoint: Record<string, string | number> = {
      metric: config?.label || metric
    };
    devices.forEach(device => {
      dataPoint[device.id] = Math.round((normalizedValues[device.id][metric] || 0) * 100);
    });
    return dataPoint;
  });

  // Bar chart data
  const barData = devices.map(device => ({
    name: `${device.manufacturer} ${device.model}`,
    id: device.id,
    score: result.compositeScores[device.id],
    price: device.price
  }));

  // Scatter plot data (price vs performance)
  const scatterData = devices.map(device => ({
    name: `${device.manufacturer} ${device.model}`,
    price: device.price,
    performance: result.compositeScores[device.id],
    id: device.id
  }));

  return { radarData, barData, scatterData };
};
