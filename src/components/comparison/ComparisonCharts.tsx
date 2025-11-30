import { useState } from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell,
} from 'recharts';
import { ComparisonResult, getChartData } from '@/lib/comparison';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Download, Image } from 'lucide-react';

const CHART_COLORS = [
  'hsl(217, 91%, 60%)',   // Primary blue
  'hsl(142, 76%, 36%)',   // Success green
  'hsl(280, 65%, 60%)',   // Purple
  'hsl(38, 92%, 50%)',    // Warning orange
  'hsl(0, 84%, 60%)',     // Destructive red
  'hsl(172, 66%, 50%)',   // Teal
];

interface ComparisonChartsProps {
  result: ComparisonResult;
}

export function ComparisonCharts({ result }: ComparisonChartsProps) {
  const [activeTab, setActiveTab] = useState('radar');
  const { radarData, barData, scatterData } = getChartData(result);

  const deviceNames = result.devices.map(d => ({
    id: d.id,
    name: `${d.manufacturer} ${d.model}`.slice(0, 20)
  }));

  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-lg">Comparison Results</CardTitle>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Image className="w-4 h-4 mr-2" />
            Export PNG
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="radar">Radar</TabsTrigger>
            <TabsTrigger value="bar">Bar Chart</TabsTrigger>
            <TabsTrigger value="scatter">Price vs Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="radar" className="mt-0">
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(217, 33%, 20%)" />
                  <PolarAngleAxis 
                    dataKey="metric" 
                    tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 12 }}
                  />
                  <PolarRadiusAxis 
                    angle={30} 
                    domain={[0, 100]}
                    tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 10 }}
                  />
                  {deviceNames.map((device, index) => (
                    <Radar
                      key={device.id}
                      name={device.name}
                      dataKey={device.id}
                      stroke={CHART_COLORS[index % CHART_COLORS.length]}
                      fill={CHART_COLORS[index % CHART_COLORS.length]}
                      fillOpacity={0.15}
                      strokeWidth={2}
                    />
                  ))}
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(222, 40%, 10%)',
                      border: '1px solid hsl(217, 33%, 20%)',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'hsl(210, 40%, 98%)' }}
                  />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="bar" className="mt-0">
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 20%)" />
                  <XAxis 
                    type="number" 
                    domain={[0, 100]}
                    tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 12 }}
                  />
                  <YAxis 
                    type="category" 
                    dataKey="name" 
                    width={150}
                    tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(222, 40%, 10%)',
                      border: '1px solid hsl(217, 33%, 20%)',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'hsl(210, 40%, 98%)' }}
                    formatter={(value: number) => [`${value}%`, 'Composite Score']}
                  />
                  <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                    {barData.map((entry, index) => (
                      <Cell key={entry.id} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="scatter" className="mt-0">
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 20%)" />
                  <XAxis 
                    type="number" 
                    dataKey="price" 
                    name="Price" 
                    unit="$"
                    tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 12 }}
                    label={{ value: 'Price ($)', position: 'bottom', fill: 'hsl(215, 20%, 65%)' }}
                  />
                  <YAxis 
                    type="number" 
                    dataKey="performance" 
                    name="Performance"
                    domain={[0, 100]}
                    tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 12 }}
                    label={{ value: 'Performance Score', angle: -90, position: 'insideLeft', fill: 'hsl(215, 20%, 65%)' }}
                  />
                  <ZAxis range={[100, 400]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(222, 40%, 10%)',
                      border: '1px solid hsl(217, 33%, 20%)',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'hsl(210, 40%, 98%)' }}
                    formatter={(value: number, name: string) => {
                      if (name === 'Price') return [`$${value}`, name];
                      return [`${value}%`, name];
                    }}
                  />
                  <Scatter data={scatterData}>
                    {scatterData.map((entry, index) => (
                      <Cell key={entry.id} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>
        </Tabs>

        {/* Score Summary */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {result.devices.map((device, index) => (
            <div 
              key={device.id}
              className="text-center p-4 rounded-lg bg-secondary/50 border border-border"
            >
              <div 
                className="text-2xl font-bold mb-1"
                style={{ color: CHART_COLORS[index % CHART_COLORS.length] }}
              >
                {result.compositeScores[device.id]}%
              </div>
              <div className="text-xs text-muted-foreground truncate">
                {device.model}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
