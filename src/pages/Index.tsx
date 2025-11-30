import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DeviceCard } from '@/components/devices/DeviceCard';
import { CategoryCard } from '@/components/devices/CategoryCard';
import { mockDevices } from '@/lib/mockData';
import { ArrowRight, BarChart2, Search, CheckCircle, Sliders, TrendingUp } from 'lucide-react';
import { DeviceType } from '@/lib/types';

const categories: DeviceType[] = ['smartphone', 'cpu', 'gpu', 'ram'];

const features = [
  {
    icon: Sliders,
    title: '1. Select',
    description: 'Choose the devices or components you want to compare from our extensive database.'
  },
  {
    icon: BarChart2,
    title: '2. Analyze',
    description: 'View detailed side-by-side specs, benchmarks, and pricing in an easy-to-read format.'
  },
  {
    icon: CheckCircle,
    title: '3. Decide',
    description: 'Make an informed decision with our clear, data-driven insights and recommendations.'
  }
];

export default function Index() {
  // Get trending items (top performers from each category)
  const trendingItems = [
    mockDevices.find(d => d.id === 'iphone-15-pro'),
    mockDevices.find(d => d.id === 'ryzen-9-7950x'),
    mockDevices.find(d => d.id === 'rtx-4090'),
  ].filter(Boolean);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(217_91%_60%/0.1),transparent_50%)]" />
        <div className="container relative py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
              Compare tech.{' '}
              <span className="text-gradient">Choose smarter.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              An unbiased comparison engine for the latest smartphones, CPUs, GPUs, and RAM. 
              Make informed decisions with our clear, data-driven insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/compare">
                <Button variant="hero" size="xl">
                  Start Comparing
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/browse">
                <Button variant="hero-outline" size="xl">
                  Explore Devices
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 border-b border-border">
        <div className="container">
          <h2 className="text-xl font-semibold text-foreground mb-6">
            Explore Popular Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map(category => (
              <CategoryCard key={category} type={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-16 border-b border-border">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">
                Trending Items This Week
              </h2>
            </div>
            <Link to="/browse">
              <Button variant="ghost" size="sm">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingItems.map(device => device && (
              <DeviceCard key={device.id} device={device} showAddButton={false} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
            Simple & Fast Comparisons
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-secondary flex items-center justify-center">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 border-t border-border">
        <div className="container">
          <Card className="bg-gradient-to-r from-primary/10 to-purple-500/10 border-primary/20">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Ready to find your perfect tech?
              </h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Compare up to 6 devices side-by-side with interactive charts and comprehensive benchmarks.
              </p>
              <Link to="/compare">
                <Button variant="hero" size="lg">
                  Start Comparing Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
}
