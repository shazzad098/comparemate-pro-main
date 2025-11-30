import { Device, DeviceType } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, Plus, Smartphone, Cpu, MonitorPlay, MemoryStick } from 'lucide-react';
import { cn } from '@/lib/utils';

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

interface DeviceSlotProps {
  device?: Device;
  index: number;
  onRemove?: () => void;
  onAdd?: () => void;
  disabled?: boolean;
}

export function DeviceSlot({ device, index, onRemove, onAdd, disabled }: DeviceSlotProps) {
  if (!device) {
    return (
      <Card 
        className={cn(
          "aspect-[3/4] flex flex-col items-center justify-center border-dashed border-2 cursor-pointer transition-all duration-200",
          disabled 
            ? "opacity-50 cursor-not-allowed border-border" 
            : "border-border hover:border-primary/50 hover:bg-secondary/30"
        )}
        onClick={disabled ? undefined : onAdd}
      >
        <Plus className="w-10 h-10 text-muted-foreground mb-3" />
        <span className="text-sm text-muted-foreground">Add Device</span>
        <span className="text-xs text-muted-foreground mt-1">Slot {index + 1}</span>
      </Card>
    );
  }

  const Icon = typeIcons[device.type];

  return (
    <Card className="aspect-[3/4] overflow-hidden relative group">
      <Button
        variant="destructive"
        size="icon"
        className="absolute top-2 right-2 z-10 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={onRemove}
      >
        <X className="w-4 h-4" />
      </Button>
      
      <div className="h-1/2 bg-secondary/50 flex items-center justify-center">
        <Icon className="w-16 h-16 text-muted-foreground/30" />
      </div>
      
      <div className="p-3 space-y-2">
        <Badge variant={typeBadgeVariants[device.type]} className="capitalize text-xs">
          {device.type}
        </Badge>
        <h4 className="font-semibold text-sm text-foreground truncate">{device.model}</h4>
        <p className="text-xs text-muted-foreground">{device.manufacturer}</p>
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-muted-foreground">Score</span>
          <span className="text-sm font-bold text-primary">{device.overallScore}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Price</span>
          <span className="text-sm font-semibold text-foreground">${device.price}</span>
        </div>
      </div>
    </Card>
  );
}
