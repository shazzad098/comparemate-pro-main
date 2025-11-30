import { useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { DeviceCard } from '@/components/devices/DeviceCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { filterDevices, getManufacturers } from '@/lib/mockData';
import { DeviceType } from '@/lib/types';
import { Search, Filter, X, Smartphone, Cpu, MonitorPlay, MemoryStick } from 'lucide-react';

const typeConfig: Record<DeviceType, { icon: React.ElementType; label: string }> = {
  smartphone: { icon: Smartphone, label: 'Smartphones' },
  cpu: { icon: Cpu, label: 'CPUs' },
  gpu: { icon: MonitorPlay, label: 'GPUs' },
  ram: { icon: MemoryStick, label: 'RAM' },
};

export default function Browse() {
  const { type } = useParams<{ type?: string }>();
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedType, setSelectedType] = useState<string>(type || 'all');
  const [selectedManufacturer, setSelectedManufacturer] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [sortBy, setSortBy] = useState<string>('score');
  const [showFilters, setShowFilters] = useState(false);

  const manufacturers = useMemo(() => {
    return getManufacturers(selectedType !== 'all' ? selectedType : undefined);
  }, [selectedType]);

  const filteredDevices = useMemo(() => {
    let devices = filterDevices({
      type: selectedType !== 'all' ? selectedType : undefined,
      manufacturer: selectedManufacturer !== 'all' ? selectedManufacturer : undefined,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      query: query || undefined
    });

    switch (sortBy) {
      case 'score':
        devices.sort((a, b) => b.overallScore - a.overallScore);
        break;
      case 'price-low':
        devices.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        devices.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        devices.sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
        break;
    }

    return devices;
  }, [selectedType, selectedManufacturer, priceRange, query, sortBy]);

  const clearFilters = () => {
    setQuery('');
    setSelectedType(type || 'all');
    setSelectedManufacturer('all');
    setPriceRange([0, 2000]);
    setSortBy('score');
  };

  const hasActiveFilters = query || selectedManufacturer !== 'all' || priceRange[0] > 0 || priceRange[1] < 2000;

  const pageTitle = type && typeConfig[type as DeviceType]
    ? typeConfig[type as DeviceType].label
    : 'All Devices';

  return (
    <Layout>
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">{pageTitle}</h1>
          <p className="text-muted-foreground">
            Browse and compare {filteredDevices.length} devices
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className={`lg:w-72 shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <Card className="sticky top-24">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-lg">Filters</CardTitle>
                {hasActiveFilters && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="w-4 h-4 mr-1" />
                    Clear
                  </Button>
                )}
              </CardHeader>
              <CardContent className="space-y-6">
                {!type && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Category</label>
                    <Select value={selectedType} onValueChange={setSelectedType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="smartphone">Smartphones</SelectItem>
                        <SelectItem value="cpu">CPUs</SelectItem>
                        <SelectItem value="gpu">GPUs</SelectItem>
                        <SelectItem value="ram">RAM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Manufacturer</label>
                  <Select value={selectedManufacturer} onValueChange={setSelectedManufacturer}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Manufacturers</SelectItem>
                      {manufacturers.map(m => (
                        <SelectItem key={m} value={m}>{m}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-foreground">Price Range</label>
                    <span className="text-sm text-muted-foreground">
                      ${priceRange[0]} - ${priceRange[1]}
                    </span>
                  </div>
                  <Slider
                    value={priceRange}
                    onValueChange={(value) => setPriceRange(value as [number, number])}
                    min={0}
                    max={2000}
                    step={50}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Sort By</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="score">Highest Score</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="newest">Newest First</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </aside>

          <div className="flex-1">
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search devices..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button
                variant="outline"
                className="lg:hidden"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>

            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mb-6">
                {query && (
                  <Badge variant="secondary" className="gap-1">
                    Search: {query}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setQuery('')} />
                  </Badge>
                )}
                {selectedManufacturer !== 'all' && (
                  <Badge variant="secondary" className="gap-1">
                    {selectedManufacturer}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedManufacturer('all')} />
                  </Badge>
                )}
                {(priceRange[0] > 0 || priceRange[1] < 2000) && (
                  <Badge variant="secondary" className="gap-1">
                    ${priceRange[0]} - ${priceRange[1]}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setPriceRange([0, 2000])} />
                  </Badge>
                )}
              </div>
            )}

            {filteredDevices.length === 0 ? (
              <Card className="text-center py-16">
                <CardContent>
                  <p className="text-muted-foreground">No devices found matching your criteria.</p>
                  <Button variant="outline" className="mt-4" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredDevices.map(device => (
                  <DeviceCard key={device.id} device={device} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
