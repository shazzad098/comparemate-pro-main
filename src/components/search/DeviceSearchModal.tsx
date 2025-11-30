import { useState, useMemo } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Plus, Smartphone, Cpu, MonitorPlay, MemoryStick } from 'lucide-react';
import { Device, DeviceType } from '@/lib/types';
import { mockDevices } from '@/lib/mockData';
import { cn } from '@/lib/utils';

const typeIcons: Record<DeviceType, React.ElementType> = {
  smartphone: Smartphone,
  cpu: Cpu,
  gpu: MonitorPlay,
  ram: MemoryStick,
};

interface DeviceSearchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectDevice: (device: Device) => void;
  selectedDevices: Device[];
  lockedType?: DeviceType;
}

export function DeviceSearchModal({
  open,
  onOpenChange,
  onSelectDevice,
  selectedDevices,
  lockedType
}: DeviceSearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeType, setActiveType] = useState<DeviceType | 'all'>(lockedType || 'all');

  const filteredDevices = useMemo(() => {
    let devices = mockDevices;
    
    if (activeType !== 'all') {
      devices = devices.filter(d => d.type === activeType);
    }
    
    if (query) {
      const lowerQuery = query.toLowerCase();
      devices = devices.filter(d => 
        d.model.toLowerCase().includes(lowerQuery) ||
        d.manufacturer.toLowerCase().includes(lowerQuery)
      );
    }

    // Filter out already selected devices
    devices = devices.filter(d => !selectedDevices.some(s => s.id === d.id));
    
    return devices;
  }, [query, activeType, selectedDevices]);

  const handleSelect = (device: Device) => {
    onSelectDevice(device);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Search Devices</DialogTitle>
        </DialogHeader>
        
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or manufacturer..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
            autoFocus
          />
        </div>

        {!lockedType && (
          <Tabs value={activeType} onValueChange={(v) => setActiveType(v as DeviceType | 'all')}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="smartphone">Phones</TabsTrigger>
              <TabsTrigger value="cpu">CPUs</TabsTrigger>
              <TabsTrigger value="gpu">GPUs</TabsTrigger>
              <TabsTrigger value="ram">RAM</TabsTrigger>
            </TabsList>
          </Tabs>
        )}

        <div className="flex-1 overflow-y-auto mt-4 space-y-2 scrollbar-thin pr-2">
          {filteredDevices.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No devices found
            </div>
          ) : (
            filteredDevices.map(device => {
              const Icon = typeIcons[device.type];
              return (
                <div
                  key={device.id}
                  className={cn(
                    "flex items-center gap-4 p-3 rounded-lg border border-border",
                    "hover:bg-secondary/50 hover:border-primary/30 cursor-pointer transition-all"
                  )}
                  onClick={() => handleSelect(device)}
                >
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                    <Icon className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground truncate">{device.model}</span>
                      <Badge variant={device.type as any} className="text-xs capitalize">
                        {device.type}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {device.manufacturer} · ${device.price}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-primary">{device.overallScore}</div>
                    <div className="text-xs text-muted-foreground">Score</div>
                  </div>
                  <Button variant="ghost" size="icon" className="shrink-0">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              );
            })
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
