import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import { DeviceType } from '@/lib/types';
import { metricConfigs } from '@/lib/comparison';

interface WeightSlidersProps {
  type: DeviceType;
  weights: Record<string, number>;
  onChange: (weights: Record<string, number>) => void;
}

export function WeightSliders({ type, weights, onChange }: WeightSlidersProps) {
  const metrics = metricConfigs[type];

  const handleWeightChange = (key: string, value: number[]) => {
    onChange({ ...weights, [key]: value[0] / 100 });
  };

  const resetWeights = () => {
    const defaultWeights: Record<string, number> = {};
    metrics.forEach(m => {
      defaultWeights[m.key] = m.defaultWeight;
    });
    onChange(defaultWeights);
  };

  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base">Metric Weights</CardTitle>
        <Button variant="ghost" size="sm" onClick={resetWeights}>
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {metrics.map(metric => (
          <div key={metric.key} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{metric.label}</span>
              <span className="font-medium text-foreground">
                {Math.round((weights[metric.key] || metric.defaultWeight) * 100)}%
              </span>
            </div>
            <Slider
              value={[Math.round((weights[metric.key] || metric.defaultWeight) * 100)]}
              onValueChange={(value) => handleWeightChange(metric.key, value)}
              max={100}
              step={5}
              className="w-full"
            />
          </div>
        ))}
        <div className="space-y-2 pt-2 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Price Factor</span>
            <span className="font-medium text-foreground">
              {Math.round((weights['priceScore'] || 0.15) * 100)}%
            </span>
          </div>
          <Slider
            value={[Math.round((weights['priceScore'] || 0.15) * 100)]}
            onValueChange={(value) => handleWeightChange('priceScore', value)}
            max={50}
            step={5}
            className="w-full"
          />
        </div>
      </CardContent>
    </Card>
  );
}
