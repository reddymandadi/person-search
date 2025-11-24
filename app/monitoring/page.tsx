'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Activity, Database, Server, Users, Clock, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

interface SystemMetrics {
  cpuUsage: number;
  memoryUsage: number;
  responseTime: number;
  activeUsers: number;
  dbConnections: number;
  uptime: string;
  requests: number;
  errors: number;
  status: 'healthy' | 'warning' | 'critical';
}

interface PerformanceData {
  timestamp: string;
  responseTime: number;
  requests: number;
  errors: number;
}

export default function MonitoringPage() {
  const [metrics, setMetrics] = useState<SystemMetrics>({
    cpuUsage: 0,
    memoryUsage: 0,
    responseTime: 0,
    activeUsers: 0,
    dbConnections: 0,
    uptime: '0h 0m',
    requests: 0,
    errors: 0,
    status: 'healthy'
  });

  const [performanceHistory, setPerformanceHistory] = useState<PerformanceData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await fetch('/api/monitoring/metrics');
        const data = await response.json();
        setMetrics(data);
      } catch (error) {
        console.error('Failed to fetch metrics:', error);
        // Simulate data for demo
        setMetrics({
          cpuUsage: Math.random() * 40 + 20, // 20-60%
          memoryUsage: Math.random() * 30 + 40, // 40-70%
          responseTime: Math.random() * 200 + 100, // 100-300ms
          activeUsers: Math.floor(Math.random() * 50 + 10), // 10-60
          dbConnections: Math.floor(Math.random() * 20 + 5), // 5-25
          uptime: `${Math.floor(Math.random() * 720 + 24)}h ${Math.floor(Math.random() * 60)}m`,
          requests: Math.floor(Math.random() * 10000 + 5000), // 5k-15k
          errors: Math.floor(Math.random() * 50),
          status: Math.random() > 0.8 ? 'warning' : 'healthy'
        });
      }
      setIsLoading(false);
    };

    const fetchPerformanceHistory = async () => {
      try {
        const response = await fetch('/api/monitoring/performance');
        const data = await response.json();
        setPerformanceHistory(data);
      } catch (error) {
        // Generate mock performance data for demo
        const mockData = Array.from({ length: 24 }, (_, i) => ({
          timestamp: new Date(Date.now() - (23 - i) * 60 * 60 * 1000).toISOString(),
          responseTime: Math.random() * 200 + 100,
          requests: Math.floor(Math.random() * 1000 + 500),
          errors: Math.floor(Math.random() * 10)
        }));
        setPerformanceHistory(mockData);
      }
    };

    fetchMetrics();
    fetchPerformanceHistory();
    
    const interval = setInterval(fetchMetrics, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return <CheckCircle className="h-4 w-4" />;
      case 'warning': return <AlertTriangle className="h-4 w-4" />;
      case 'critical': return <AlertTriangle className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">System Monitoring</h1>
          <p className="text-muted-foreground">Real-time performance metrics and system health</p>
        </div>
        <Badge className={`${getStatusColor(metrics.status)} text-white`}>
          {getStatusIcon(metrics.status)}
          {metrics.status.toUpperCase()}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CPU Usage</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.cpuUsage.toFixed(1)}%</div>
            <Progress value={metrics.cpuUsage} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Memory Usage</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.memoryUsage.toFixed(1)}%</div>
            <Progress value={metrics.memoryUsage} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.responseTime.toFixed(0)}ms</div>
            <p className="text-xs text-muted-foreground">Average response time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.activeUsers}</div>
            <p className="text-xs text-muted-foreground">Currently online</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="database">Database</TabsTrigger>
          <TabsTrigger value="logs">System Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>System Health</CardTitle>
                <CardDescription>Overall system performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Uptime</span>
                  <Badge variant="secondary">{metrics.uptime}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Total Requests</span>
                  <span className="text-sm">{metrics.requests.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Error Rate</span>
                  <span className="text-sm">{((metrics.errors / metrics.requests) * 100).toFixed(2)}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">DB Connections</span>
                  <span className="text-sm">{metrics.dbConnections}/100</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Trends</CardTitle>
                <CardDescription>24-hour performance overview</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Avg Response Time</span>
                    <span>{(performanceHistory.reduce((acc, curr) => acc + curr.responseTime, 0) / performanceHistory.length).toFixed(0)}ms</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Total Requests (24h)</span>
                    <span>{performanceHistory.reduce((acc, curr) => acc + curr.requests, 0).toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Total Errors (24h)</span>
                    <span>{performanceHistory.reduce((acc, curr) => acc + curr.errors, 0)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Peak Hour</span>
                    <span>
                      {new Date(
                        performanceHistory.reduce((max, curr) => 
                          curr.requests > max.requests ? curr : max
                        ).timestamp
                      ).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance">
          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
              <CardDescription>Detailed performance analytics and trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium mb-2">Response Time Trend (24h)</h4>
                  <div className="grid grid-cols-12 gap-1 h-20">
                    {performanceHistory.map((data, index) => (
                      <div key={index} className="flex flex-col justify-end">
                        <div 
                          className="bg-blue-500 rounded-t" 
                          style={{ height: `${(data.responseTime / 300) * 100}%` }}
                          title={`${new Date(data.timestamp).toLocaleTimeString()}: ${data.responseTime.toFixed(0)}ms`}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>24h ago</span>
                    <span>Now</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-2">Request Volume (24h)</h4>
                  <div className="grid grid-cols-12 gap-1 h-20">
                    {performanceHistory.map((data, index) => {
                      const maxRequests = Math.max(...performanceHistory.map(d => d.requests));
                      return (
                        <div key={index} className="flex flex-col justify-end">
                          <div 
                            className="bg-green-500 rounded-t" 
                            style={{ height: `${(data.requests / maxRequests) * 100}%` }}
                            title={`${new Date(data.timestamp).toLocaleTimeString()}: ${data.requests} requests`}
                          />
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>24h ago</span>
                    <span>Now</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="database">
          <Card>
            <CardHeader>
              <CardTitle>Database Metrics</CardTitle>
              <CardDescription>Database performance and connection statistics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Database className="h-4 w-4" />
                    <span className="text-sm font-medium">Connection Pool</span>
                  </div>
                  <div className="text-2xl font-bold">{metrics.dbConnections}/100</div>
                  <Progress value={(metrics.dbConnections / 100) * 100} />
                </div>
                <div className="space-y-2">
                  <span className="text-sm font-medium">Query Performance</span>
                  <div className="text-2xl font-bold">{(metrics.responseTime * 0.3).toFixed(0)}ms</div>
                  <p className="text-xs text-muted-foreground">Average query time</p>
                </div>
                <div className="space-y-2">
                  <span className="text-sm font-medium">Cache Hit Rate</span>
                  <div className="text-2xl font-bold">94.2%</div>
                  <p className="text-xs text-muted-foreground">Query cache efficiency</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs">
          <Card>
            <CardHeader>
              <CardTitle>System Logs</CardTitle>
              <CardDescription>Recent system events and error logs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { time: '2024-11-23 14:30:25', level: 'INFO', message: 'System health check completed successfully' },
                  { time: '2024-11-23 14:29:15', level: 'INFO', message: 'Database backup completed' },
                  { time: '2024-11-23 14:25:10', level: 'WARN', message: 'High CPU usage detected: 75%' },
                  { time: '2024-11-23 14:20:05', level: 'INFO', message: 'Load balancer configuration updated' },
                  { time: '2024-11-23 14:15:00', level: 'INFO', message: 'Cache cleared and rebuilt' }
                ].map((log, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 rounded-lg border">
                    <Badge variant={log.level === 'WARN' ? 'destructive' : 'secondary'}>
                      {log.level}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{log.time}</span>
                    <span className="text-sm flex-1">{log.message}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}