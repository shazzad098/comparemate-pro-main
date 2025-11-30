import { createContext, useContext, useState, ReactNode } from 'react';
import { Device } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface CompareContextType {
  compareDevices: Device[];
  addToCompare: (device: Device) => boolean;
  removeFromCompare: (deviceId: string) => void;
  clearCompare: () => void;
  isInCompare: (deviceId: string) => boolean;
  canAddToCompare: (device: Device) => boolean;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

const MAX_COMPARE_DEVICES = 6;

export function CompareProvider({ children }: { children: ReactNode }) {
  const [compareDevices, setCompareDevices] = useState<Device[]>([]);
  const { toast } = useToast();

  const lockedType = compareDevices.length > 0 ? compareDevices[0].type : null;

  const canAddToCompare = (device: Device): boolean => {
    if (compareDevices.length >= MAX_COMPARE_DEVICES) return false;
    if (lockedType && device.type !== lockedType) return false;
    if (compareDevices.some(d => d.id === device.id)) return false;
    return true;
  };

  const addToCompare = (device: Device): boolean => {
    if (!canAddToCompare(device)) {
      if (compareDevices.length >= MAX_COMPARE_DEVICES) {
        toast({
          title: "Compare Full",
          description: `You can only compare up to ${MAX_COMPARE_DEVICES} devices.`,
          variant: "destructive"
        });
      } else if (lockedType && device.type !== lockedType) {
        toast({
          title: "Type Mismatch",
          description: `You can only compare devices of the same type (${lockedType}).`,
          variant: "destructive"
        });
      } else if (compareDevices.some(d => d.id === device.id)) {
        toast({
          title: "Already Added",
          description: `${device.model} is already in your comparison.`,
        });
      }
      return false;
    }

    setCompareDevices([...compareDevices, device]);
    toast({
      title: "Added to Compare",
      description: `${device.model} has been added to your comparison.`,
    });
    return true;
  };

  const removeFromCompare = (deviceId: string) => {
    setCompareDevices(compareDevices.filter(d => d.id !== deviceId));
  };

  const clearCompare = () => {
    setCompareDevices([]);
  };

  const isInCompare = (deviceId: string): boolean => {
    return compareDevices.some(d => d.id === deviceId);
  };

  return (
    <CompareContext.Provider value={{
      compareDevices,
      addToCompare,
      removeFromCompare,
      clearCompare,
      isInCompare,
      canAddToCompare,
    }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (context === undefined) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
}
