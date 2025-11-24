'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Scale, 
  Zap, 
  Users, 
  Database, 
  Server, 
  TrendingUp, 
  AlertCircle,
  CheckCircle2,
  Play,
  Pause,
  BarChart3
} from 'lucide-react';

interface LoadTestResult {
  id: string;
  timestamp: string;
  duration: number;
  virtualUsers: number;
  requestsPerSecond: number;
  averageResponseTime: number;
  p95ResponseTime: number;
  p99ResponseTime: number;
  errorRate: number;
  status: 'running' | 'completed' | 'failed';
}

interface ScalabilityMetrics {
  currentCapacity: number;
  maxCapacity: number;
  autoScaling: boolean;
  instanceCount: number;
  cpuThreshold: number;
  memoryThreshold: number;
  responseTimeTarget: number;
}

export default function ScalabilityPage() {
  const [loadTests, setLoadTests] = useState<LoadTestResult[]>([]);
  const [metrics, setMetrics] = useState<ScalabilityMetrics>({
    currentCapacity: 0,
    maxCapacity: 1000,
    autoScaling: true,
    instanceCount: 2,
    cpuThreshold: 70,
    memoryThreshold: 80,
    responseTimeTarget: 200
  });
  const [isRunningTest, setIsRunningTest] = useState(false);
  const [currentTest, setCurrentTest] = useState<LoadTestResult | null>(null);

  useEffect(() => {
    // Simulate loading existing test results
    const mockResults: LoadTestResult[] = [
      {
        id: '1',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        duration: 300,
        virtualUsers: 100,
        requestsPerSecond: 245,
        averageResponseTime: 125,
        p95ResponseTime: 280,
        p99ResponseTime: 450,
        errorRate: 0.12,
        status: 'completed'
      },
      {
        id: '2',
        timestamp: new Date(Date.now() - 43200000).toISOString(),
        duration: 600,
        virtualUsers: 500,
        requestsPerSecond: 890,
        averageResponseTime: 185,
        p95ResponseTime: 420,
        p99ResponseTime: 650,
        errorRate: 0.28,
        status: 'completed'
      },
      {
        id: '3',
        timestamp: new Date(Date.now() - 21600000).toISOString(),
        duration: 900,
        virtualUsers: 1000,
        requestsPerSecond: 1250,
        averageResponseTime: 320,
        p95ResponseTime: 750,
        p99ResponseTime: 1200,
        errorRate: 1.45,
        status: 'completed'
      }
    ];
    setLoadTests(mockResults);

    // Simulate current capacity metrics
    setMetrics(prev => ({
      ...prev,
      currentCapacity: Math.floor(Math.random() * 400 + 200) // 200-600 current users
    }));
  }, []);

  const startLoadTest = async (virtualUsers: number, duration: number) => {
    if (isRunningTest) return;
    
    setIsRunningTest(true);
    const newTest: LoadTestResult = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      duration,
      virtualUsers,
      requestsPerSecond: 0,
      averageResponseTime: 0,
      p95ResponseTime: 0,
      p99ResponseTime: 0,
      errorRate: 0,
      status: 'running'
    };
    
    setCurrentTest(newTest);
    
    // Simulate load test progress
    const interval = setInterval(() => {
      setCurrentTest(prev => {
        if (!prev) return null;
        
        const progress = Math.min(100, ((Date.now() - new Date(prev.timestamp).getTime()) / (duration * 1000)) * 100);
        
        if (progress >= 100) {
          clearInterval(interval);
          const completedTest: LoadTestResult = {
            ...prev,
            requestsPerSecond: Math.floor(Math.random() * 500 + virtualUsers * 2),
            averageResponseTime: Math.floor(Math.random() * 200 + 100),
            p95ResponseTime: Math.floor(Math.random() * 400 + 300),
            p99ResponseTime: Math.floor(Math.random() * 600 + 500),
            errorRate: Math.random() * 2,
            status: 'completed'
          };
          
          setLoadTests(prev => [completedTest, ...prev]);
          setIsRunningTest(false);
          setCurrentTest(null);
          return completedTest;
        }
        
        return {
          ...prev,
          requestsPerSecond: Math.floor(Math.random() * 200 + virtualUsers),
          averageResponseTime: Math.floor(Math.random() * 150 + 100),
          errorRate: Math.random() * 1
        };
      });
    }, 1000);
    
    setTimeout(() => {
      clearInterval(interval);
    }, duration * 1000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'running':
        return <Badge className="bg-blue-500"><Play className="h-3 w-3 mr-1" />Running</Badge>;
      case 'completed':
        return <Badge className="bg-green-500"><CheckCircle2 className="h-3 w-3 mr-1" />Completed</Badge>;
      case 'failed':
        return <Badge variant="destructive"><AlertCircle className="h-3 w-3 mr-1" />Failed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const calculateCapacityUtilization = () => {
    return (metrics.currentCapacity / metrics.maxCapacity) * 100;
  };

  const getCapacityStatus = () => {
    const utilization = calculateCapacityUtilization();
    if (utilization < 50) return { status: 'optimal', color: 'text-green-600' };
    if (utilization < 80) return { status: 'good', color: 'text-yellow-600' };
    return { status: 'high', color: 'text-red-600' };
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Scalability & Load Testing</h1>
          <p className="text-muted-foreground">System capacity analysis and performance optimization</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="gap-1">
            <Scale className="h-3 w-3" />
            Auto-scaling: {metrics.autoScaling ? 'ON' : 'OFF'}
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Server className="h-3 w-3" />
            {metrics.instanceCount} instances
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Load</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.currentCapacity}</div>
            <Progress value={calculateCapacityUtilization()} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {calculateCapacityUtilization().toFixed(1)}% of max capacity
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Max Capacity</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.maxCapacity}</div>
            <p className={`text-xs mt-1 ${getCapacityStatus().color}`}>
              Status: {getCapacityStatus().status.toUpperCase()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Target</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.responseTimeTarget}ms</div>
            <p className="text-xs text-muted-foreground mt-1">Target response time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Auto-scaling</CardTitle>
            <Scale className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.autoScaling ? 'ON' : 'OFF'}</div>
            <p className="text-xs text-muted-foreground mt-1">
              CPU: {metrics.cpuThreshold}% | MEM: {metrics.memoryThreshold}%
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="load-testing" className="space-y-4">
        <TabsList>
          <TabsTrigger value="load-testing">Load Testing</TabsTrigger>
          <TabsTrigger value="auto-scaling">Auto-scaling</TabsTrigger>
          <TabsTrigger value="optimization">Optimization</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="load-testing" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Start Load Test</CardTitle>
                <CardDescription>Run performance tests with different load scenarios</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    onClick={() => startLoadTest(100, 60)} 
                    disabled={isRunningTest}
                    className="h-20 flex flex-col gap-1"
                  >
                    <span className="font-semibold">Light Load</span>
                    <span className="text-xs">100 users • 1 min</span>
                  </Button>
                  <Button 
                    onClick={() => startLoadTest(500, 180)} 
                    disabled={isRunningTest}
                    className="h-20 flex flex-col gap-1"
                  >
                    <span className="font-semibold">Medium Load</span>
                    <span className="text-xs">500 users • 3 min</span>
                  </Button>
                  <Button 
                    onClick={() => startLoadTest(1000, 300)} 
                    disabled={isRunningTest}
                    className="h-20 flex flex-col gap-1"
                  >
                    <span className="font-semibold">Heavy Load</span>
                    <span className="text-xs">1000 users • 5 min</span>
                  </Button>
                  <Button 
                    onClick={() => startLoadTest(2000, 600)} 
                    disabled={isRunningTest}
                    variant="outline"
                    className="h-20 flex flex-col gap-1"
                  >
                    <span className="font-semibold">Stress Test</span>
                    <span className="text-xs">2000 users • 10 min</span>
                  </Button>
                </div>
                
                {currentTest && (
                  <div className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Current Test</span>
                      {getStatusBadge(currentTest.status)}
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>Virtual Users: {currentTest.virtualUsers}</div>
                      <div>RPS: {currentTest.requestsPerSecond}</div>
                      <div>Avg Response: {currentTest.averageResponseTime}ms</div>
                      <div>Error Rate: {currentTest.errorRate.toFixed(2)}%</div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Test Results</CardTitle>
                <CardDescription>Historical load test performance data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {loadTests.slice(0, 5).map((test) => (
                    <div key={test.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{test.virtualUsers} users</span>
                          {getStatusBadge(test.status)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {new Date(test.timestamp).toLocaleDateString()} • {test.duration}s
                        </div>
                      </div>
                      <div className="text-right space-y-1">
                        <div className="text-sm font-medium">{test.averageResponseTime}ms avg</div>
                        <div className="text-sm text-muted-foreground">{test.errorRate.toFixed(2)}% errors</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="auto-scaling">
          <Card>
            <CardHeader>
              <CardTitle>Auto-scaling Configuration</CardTitle>
              <CardDescription>Automatic capacity management settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium mb-2">Scaling Triggers</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">CPU Usage</span>
                        <Badge variant="outline">{metrics.cpuThreshold}%</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">Memory Usage</span>
                        <Badge variant="outline">{metrics.memoryThreshold}%</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">Response Time</span>
                        <Badge variant="outline">{metrics.responseTimeTarget}ms</Badge>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium mb-2">Scaling History</h4>
                    <div className="space-y-2">
                      {[
                        { time: '14:30', action: 'Scale Up', instances: '2 → 3', reason: 'High CPU (75%)' },
                        { time: '13:45', action: 'Scale Down', instances: '3 → 2', reason: 'Low traffic' },
                        { time: '12:15', action: 'Scale Up', instances: '2 → 3', reason: 'Response time > 200ms' },
                        { time: '11:30', action: 'Scale Up', instances: '1 → 2', reason: 'High memory (85%)' }
                      ].map((event, index) => (
                        <div key={index} className="flex items-center justify-between p-2 text-sm border rounded">
                          <span className="text-muted-foreground">{event.time}</span>
                          <span className="font-medium">{event.action}</span>
                          <span>{event.instances}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="optimization">
          <Card>
            <CardHeader>
              <CardTitle>Performance Optimization</CardTitle>
              <CardDescription>System optimization strategies and recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium mb-3">Optimization Recommendations</h4>
                  <div className="space-y-3">
                    {[
                      {
                        title: 'Database Query Optimization',
                        impact: 'High',
                        description: 'Add indexes for frequently accessed user data queries',
                        status: 'pending'
                      },
                      {
                        title: 'CDN Configuration',
                        impact: 'Medium',
                        description: 'Enable CDN for static assets to reduce load times',
                        status: 'implemented'
                      },
                      {
                        title: 'Connection Pooling',
                        impact: 'High',
                        description: 'Optimize database connection pool size',
                        status: 'implemented'
                      },
                      {
                        title: 'Caching Strategy',
                        impact: 'Medium',
                        description: 'Implement Redis caching for search results',
                        status: 'pending'
                      }
                    ].map((rec, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-1">
                          <div className="font-medium">{rec.title}</div>
                          <div className="text-sm text-muted-foreground">{rec.description}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={rec.impact === 'High' ? 'destructive' : 'secondary'}>
                            {rec.impact}
                          </Badge>
                          <Badge variant={rec.status === 'implemented' ? 'default' : 'outline'}>
                            {rec.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Performance Reports</CardTitle>
              <CardDescription>Comprehensive system performance analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <BarChart3 className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                    <div className="text-2xl font-bold">98.5%</div>
                    <div className="text-sm text-muted-foreground">Uptime</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-500" />
                    <div className="text-2xl font-bold">156ms</div>
                    <div className="text-sm text-muted-foreground">Avg Response</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <CheckCircle2 className="h-8 w-8 mx-auto mb-2 text-emerald-500" />
                    <div className="text-2xl font-bold">99.8%</div>
                    <div className="text-sm text-muted-foreground">Success Rate</div>
                  </div>
                </div>
                
                <div className="pt-4">
                  <h4 className="text-sm font-medium mb-3">Key Performance Indicators</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Peak concurrent users handled</span>
                      <span className="font-medium">1,250</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Maximum requests per second</span>
                      <span className="font-medium">2,100</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Database query optimization impact</span>
                      <span className="font-medium">-40% response time</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Auto-scaling efficiency</span>
                      <span className="font-medium">92%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}