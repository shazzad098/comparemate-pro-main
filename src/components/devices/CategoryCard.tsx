import { Link } from 'react-router-dom';
import { DeviceType } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Smartphone, Cpu, MonitorPlay, MemoryStick } from 'lucide-react';
import { cn } from '@/lib/utils';

const categoryConfig: Record<DeviceType, {
  icon: React.ElementType;
  label: string;
  bgClass: string;
  iconClass: string;
}> = {
  smartphone: {
    icon: Smartphone,
    label: 'Smartphones',
    bgClass: 'bg-primary/10 hover:bg-primary/20',
    iconClass: 'text-primary',
  },
  cpu: {
    icon: Cpu,
    label: 'CPUs',
    bgClass: 'bg-success/10 hover:bg-success/20',
    iconClass: 'text-success',
  },
  gpu: {
    icon: MonitorPlay,
    label: 'GPUs',
    bgClass: 'bg-purple-500/10 hover:bg-purple-500/20',
    iconClass: 'text-purple-400',
  },
  ram: {
    icon: MemoryStick,
    label: 'RAM',
    bgClass: 'bg-warning/10 hover:bg-warning/20',
    iconClass: 'text-warning',
  },
};

interface CategoryCardProps {
  type: DeviceType;
}

export function CategoryCard({ type }: CategoryCardProps) {
  const config = categoryConfig[type];
  const Icon = config.icon;

  return (
    <Link to={`/browse/${type}`}>
      <Card className={cn(
        "flex items-center gap-4 p-4 transition-all duration-300 cursor-pointer border-border hover:border-transparent",
        config.bgClass
      )}>
        <div className={cn("p-2 rounded-lg", config.bgClass)}>
          <Icon className={cn("w-5 h-5", config.iconClass)} />
        </div>
        <span className="font-medium text-foreground">{config.label}</span>
      </Card>
    </Link>
  );
}
