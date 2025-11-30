import { Link } from 'react-router-dom';
import { Device, DeviceType } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, Check, Smartphone, Cpu, MonitorPlay, MemoryStick } from 'lucide-react';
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

interface DeviceCardProps {
  device: Device;
  showAddButton?: boolean;
}

export function DeviceCard({ device, showAddButton = true }: DeviceCardProps) {
  const Icon = typeIcons[device.type];
  const { addToCompare, isInCompare, canAddToCompare } = useCompare();
  
  const inCompare = isInCompare(device.id);
  const canAdd = canAddToCompare(device);

  return (
    <Card variant="interactive" className="group overflow-hidden">
      <div className="relative aspect-square bg-secondary/50 flex items-center justify-center overflow-hidden">
        <div className="absolute top-3 left-3">
          <Badge variant={typeBadgeVariants[device.type]} className="capitalize">
            <Icon className="w-3 h-3 mr-1" />
            {device.type}
          </Badge>
        </div>
        <div className="w-32 h-32 flex items-center justify-center text-muted-foreground transition-transform duration-300 group-hover:scale-110">
          <Icon className="w-20 h-20 opacity-30" />
        </div>
      </div>
      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground truncate">{device.model}</h3>
          <p className="text-sm text-muted-foreground">{device.manufacturer}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Score:</span>
              <span className="text-sm font-semibold text-primary">{device.overallScore}/100</span>
            </div>
            <span className="font-bold text-foreground">${device.price}</span>
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <Link to={`/device/${device.id}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              View Details
            </Button>
          </Link>
          {showAddButton && (
            <Button
              variant={inCompare ? "secondary" : "default"}
              size="sm"
              onClick={() => addToCompare(device)}
              disabled={inCompare || !canAdd}
              className="px-3"
            >
              {inCompare ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
