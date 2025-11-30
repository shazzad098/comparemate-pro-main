import { useParams, Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { DeviceCard } from '@/components/devices/DeviceCard';
import { getDeviceById, getDevicesByType } from '@/lib/mockData';
import { DeviceType, SmartphoneSpecs, CPUSpecs, GPUSpecs, RAMSpecs } from '@/lib/types';
import { Plus, Check, ArrowLeft, Smartphone, Cpu, MonitorPlay, MemoryStick } from 'lucide-react';
import { useCompare } from '@/contexts/CompareContext';

const typeIcons: Record<DeviceType, React.ElementType> = {
  smartphone: Smartphone,
  cpu: Cpu,
  gpu: MonitorPlay,
  ram: MemoryStick,
};

const typeBadgeVariants: Record<DeviceType, 'smartphone' | 'cpu' | 'gpu' | 'ram'> = {
  smartphone: 'smartphone',
  cpu: 'cpu',
  gpu: 'gpu',
  ram: 'ram',
};

export default function DeviceDetail() {
  const { id } = useParams<{ id: string }>();
  const { addToCompare, isInCompare, canAddToCompare } = useCompare();
  const device = getDeviceById(id || '');

  if (!device) {
    return (
      <Layout>
        <div className="container py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Device Not Found</h1>
          <Link to="/browse">
            <Button>Browse All Devices</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const Icon = typeIcons[device.type];
  const similarDevices = getDevicesByType(device.type)
    .filter(d => d.id !== device.id)
    .slice(0, 3);

  const inCompare = isInCompare(device.id);
  const canAdd = canAddToCompare(device);

  const renderSpecs = () => {
    switch (device.type) {
      case 'smartphone': {
        const specs = device.specs as SmartphoneSpecs;
        return (
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-foreground mb-4">Display</h4>
              <dl className="space-y-3">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Type</dt>
                  <dd className="text-foreground">{specs.displayType}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Size</dt>
                  <dd className="text-foreground">{specs.displaySize}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Resolution</dt>
                  <dd className="text-foreground">{specs.resolution}</dd>
                </div>
              </dl>
              
              <h4 className="font-semibold text-foreground mb-4 mt-8">Camera</h4>
              <dl className="space-y-3">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Main</dt>
                  <dd className="text-foreground text-right">{specs.mainCamera}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Front</dt>
                  <dd className="text-foreground">{specs.frontCamera}</dd>
                </div>
              </dl>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Performance</h4>
              <dl className="space-y-3">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Chipset</dt>
                  <dd className="text-foreground text-right">{specs.chipset}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">CPU</dt>
                  <dd className="text-foreground">{specs.cpu}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">RAM</dt>
                  <dd className="text-foreground">{specs.ram}</dd>
                </div>
              </dl>
              
              <h4 className="font-semibold text-foreground mb-4 mt-8">Battery</h4>
              <dl className="space-y-3">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Type</dt>
                  <dd className="text-foreground text-right">{specs.battery}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Charging</dt>
                  <dd className="text-foreground text-right">{specs.charging}</dd>
                </div>
              </dl>
            </div>
          </div>
        );
      }
      case 'cpu': {
        const specs = device.specs as CPUSpecs;
        return (
          <div className="grid md:grid-cols-2 gap-8">
            <dl className="space-y-3">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Cores</dt>
                <dd className="text-foreground">{specs.cores}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Threads</dt>
                <dd className="text-foreground">{specs.threads}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Base Clock</dt>
                <dd className="text-foreground">{specs.baseClock}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Boost Clock</dt>
                <dd className="text-foreground">{specs.boostClock}</dd>
              </div>
            </dl>
            <dl className="space-y-3">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Cache</dt>
                <dd className="text-foreground">{specs.cache}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">TDP</dt>
                <dd className="text-foreground">{specs.tdp}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Socket</dt>
                <dd className="text-foreground">{specs.socket}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Process</dt>
                <dd className="text-foreground">{specs.process}</dd>
              </div>
            </dl>
          </div>
        );
      }
      case 'gpu': {
        const specs = device.specs as GPUSpecs;
        return (
          <div className="grid md:grid-cols-2 gap-8">
            <dl className="space-y-3">
              {specs.cudaCores && (
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">CUDA Cores</dt>
                  <dd className="text-foreground">{specs.cudaCores.toLocaleString()}</dd>
                </div>
              )}
              {specs.streamProcessors && (
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Stream Processors</dt>
                  <dd className="text-foreground">{specs.streamProcessors.toLocaleString()}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Base Clock</dt>
                <dd className="text-foreground">{specs.baseClock}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Boost Clock</dt>
                <dd className="text-foreground">{specs.boostClock}</dd>
              </div>
            </dl>
            <dl className="space-y-3">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Memory</dt>
                <dd className="text-foreground">{specs.memory}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Memory Type</dt>
                <dd className="text-foreground">{specs.memoryType}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">TDP</dt>
                <dd className="text-foreground">{specs.tdp}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Interface</dt>
                <dd className="text-foreground">{specs.interface}</dd>
              </div>
            </dl>
          </div>
        );
      }
      case 'ram': {
        const specs = device.specs as RAMSpecs;
        return (
          <div className="grid md:grid-cols-2 gap-8">
            <dl className="space-y-3">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Capacity</dt>
                <dd className="text-foreground">{specs.capacity}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Speed</dt>
                <dd className="text-foreground">{specs.speed}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Type</dt>
                <dd className="text-foreground">{specs.type}</dd>
              </div>
            </dl>
            <dl className="space-y-3">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">CAS Latency</dt>
                <dd className="text-foreground">{specs.cas}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Voltage</dt>
                <dd className="text-foreground">{specs.voltage}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">ECC</dt>
                <dd className="text-foreground">{specs.ecc ? 'Yes' : 'No'}</dd>
              </div>
            </dl>
          </div>
        );
      }
    }
  };

  const renderBenchmarks = () => {
    const scores = device.benchmarkScores;
    const benchmarkLabels: Record<string, string> = {
      geekbenchSingle: 'Geekbench Single',
      geekbenchMulti: 'Geekbench Multi',
      antutu: 'AnTuTu',
      passmark: 'PassMark',
      cinebenchSingle: 'Cinebench Single',
      cinebenchMulti: 'Cinebench Multi',
      timespy: 'TimeSpy',
      firestrike: 'FireStrike',
      gfxbench: 'GFXBench',
      readSpeed: 'Read Speed (MB/s)',
      writeSpeed: 'Write Speed (MB/s)',
      latency: 'Latency (ns)',
    };

    return (
      <div className="space-y-4">
        {Object.entries(scores).map(([key, value]) => {
          if (value === undefined) return null;
          return (
            <div key={key} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{benchmarkLabels[key] || key}</span>
                <span className="font-medium text-foreground">{value.toLocaleString()}</span>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <Layout>
      <div className="container py-8">
        <Link to="/browse" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Browse
        </Link>

        <Card className="mb-8 overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="aspect-square bg-secondary/50 flex items-center justify-center">
              <Icon className="w-32 h-32 text-muted-foreground/30" />
            </div>

            <CardContent className="p-8 flex flex-col">
              <Badge variant={typeBadgeVariants[device.type]} className="w-fit capitalize mb-4">
                {device.type}
              </Badge>
              
              <h1 className="text-3xl font-bold text-foreground mb-2">{device.model}</h1>
              <p className="text-lg text-muted-foreground mb-6">{device.manufacturer}</p>

              <div className="bg-secondary/50 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Overall Score</span>
                  <span className="text-2xl font-bold text-primary">{device.overallScore}</span>
                </div>
                <Progress value={device.overallScore} className="h-2" />
              </div>

              <div className="flex items-center justify-between mb-6">
                <span className="text-muted-foreground">Starting Price</span>
                <span className="text-2xl font-bold text-foreground">${device.price}</span>
              </div>

              <Button 
                variant="hero" 
                size="lg" 
                className="w-full" 
                onClick={() => addToCompare(device)}
                disabled={inCompare || !canAdd}
              >
                {inCompare ? (
                  <>
                    <Check className="w-5 h-5 mr-2" />
                    Added to Compare
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 mr-2" />
                    Add to Compare
                  </>
                )}
              </Button>
            </CardContent>
          </div>
        </Card>

        <Tabs defaultValue="specs" className="mb-12">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="specs">Specifications</TabsTrigger>
            <TabsTrigger value="benchmarks">Benchmarks</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="similar">Similar Devices</TabsTrigger>
          </TabsList>

          <TabsContent value="specs">
            <Card>
              <CardContent className="p-6">
                {renderSpecs()}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="benchmarks">
            <Card>
              <CardContent className="p-6">
                {renderBenchmarks()}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance">
            <Card>
              <CardContent className="p-6 text-center py-12">
                <p className="text-muted-foreground">Performance over time charts coming soon.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="similar">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarDevices.map(d => (
                <DeviceCard key={d.id} device={d} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
