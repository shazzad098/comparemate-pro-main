import { useState, useMemo } from 'react';
import { Layout } from '@/components/layout/Layout';
import { DeviceSlot } from '@/components/comparison/DeviceSlot';
import { ComparisonCharts } from '@/components/comparison/ComparisonCharts';
import { WeightSliders } from '@/components/comparison/WeightSliders';
import { DeviceSearchModal } from '@/components/search/DeviceSearchModal';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCompare } from '@/contexts/CompareContext';
import { compareDevices } from '@/lib/comparison';
import { BarChart2, Settings2 } from 'lucide-react';

const MAX_DEVICES = 6;

export default function Compare() {
  const { compareDevices: selectedDevices, addToCompare, removeFromCompare, clearCompare } = useCompare();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [normalizeMethod, setNormalizeMethod] = useState<'minmax' | 'zscore'>('minmax');
  const [weights, setWeights] = useState<Record<string, number>>({});
  const [showSettings, setShowSettings] = useState(false);

  const lockedType = selectedDevices.length > 0 ? selectedDevices[0].type : undefined;

  const comparisonResult = useMemo(() => {
    if (selectedDevices.length < 2) return null;
    try {
      return compareDevices(selectedDevices, undefined, weights, normalizeMethod);
    } catch (e) {
      console.error('Comparison error:', e);
      return null;
    }
  }, [selectedDevices, weights, normalizeMethod]);

  return (
    <Layout>
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Compare Devices</h1>
          <p className="text-muted-foreground">
            Search and add up to {MAX_DEVICES} devices to compare side-by-side.
          </p>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">
              Selected Devices ({selectedDevices.length}/{MAX_DEVICES})
            </h2>
            {selectedDevices.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearCompare}>
                Clear All
              </Button>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {Array.from({ length: MAX_DEVICES }).map((_, index) => (
              <DeviceSlot
                key={index}
                device={selectedDevices[index]}
                index={index}
                onRemove={() => removeFromCompare(selectedDevices[index]?.id)}
                onAdd={() => setIsSearchOpen(true)}
                disabled={index > selectedDevices.length}
              />
            ))}
          </div>
        </div>

        {selectedDevices.length >= 2 ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Normalization:</span>
                <Select value={normalizeMethod} onValueChange={(v) => setNormalizeMethod(v as 'minmax' | 'zscore')}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="minmax">Min-Max</SelectItem>
                    <SelectItem value="zscore">Z-Score</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                variant={showSettings ? 'secondary' : 'outline'}
                size="sm"
                onClick={() => setShowSettings(!showSettings)}
              >
                <Settings2 className="w-4 h-4 mr-2" />
                Adjust Weights
              </Button>
            </div>

            {showSettings && lockedType && (
              <WeightSliders
                type={lockedType}
                weights={weights}
                onChange={setWeights}
              />
            )}

            {comparisonResult && (
              <ComparisonCharts result={comparisonResult} />
            )}
          </div>
        ) : (
          <Card className="border-dashed border-2 border-border">
            <CardContent className="py-16 flex flex-col items-center justify-center text-center">
              <div className="w-32 h-32 bg-secondary/50 rounded-2xl flex items-center justify-center mb-6">
                <BarChart2 className="w-16 h-16 text-muted-foreground/50" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Add devices to start comparing
              </h3>
              <p className="text-muted-foreground max-w-md mb-6">
                Use the search bar to find and add up to {MAX_DEVICES} devices. 
                You can drag and drop to reorder them.
              </p>
              <Button variant="default" onClick={() => setIsSearchOpen(true)}>
                Add a Device
              </Button>
            </CardContent>
          </Card>
        )}

        <DeviceSearchModal
          open={isSearchOpen}
          onOpenChange={setIsSearchOpen}
          onSelectDevice={addToCompare}
          selectedDevices={selectedDevices}
          lockedType={lockedType}
        />
      </div>
    </Layout>
  );
}
