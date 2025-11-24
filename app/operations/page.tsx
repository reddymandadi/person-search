'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { 
  Settings, 
  Database, 
  Server, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  BarChart3,
  RefreshCw,
  FileText,
  Users,
  Activity
} from 'lucide-react';

interface OperationTask {
  id: string;
  name: string;
  description: string;
  category: 'maintenance' | 'backup' | 'security' | 'monitoring';
  schedule: string;
  lastRun: string;
  nextRun: string;
  status: 'completed' | 'running' | 'pending' | 'failed';
  duration?: number;
}

interface SystemHealth {
  overall: 'healthy' | 'warning' | 'critical';
  services: Array<{
    name: string;
    status: 'online' | 'offline' | 'degraded';
    uptime: number;
    lastCheck: string;
  }>;
}

export default function OperationsPage() {
  const [tasks, setTasks] = useState<OperationTask[]>([]);
  const [systemHealth, setSystemHealth] = useState<SystemHealth>({
    overall: 'healthy',
    services: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [runningTasks, setRunningTasks] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Initialize with mock operational data
    const mockTasks: OperationTask[] = [
      {
        id: '1',
        name: 'Database Backup',
        description: 'Full backup of PostgreSQL database including user data and system logs',
        category: 'backup',
        schedule: 'Daily at 2:00 AM',
        lastRun: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
        nextRun: new Date(Date.now() + 82800000).toISOString(), // Next 2 AM
        status: 'completed',
        duration: 45
      },
      {
        id: '2',
        name: 'Security Scan',
        description: 'Automated vulnerability assessment and dependency audit',
        category: 'security',
        schedule: 'Weekly on Sundays',
        lastRun: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
        nextRun: new Date(Date.now() + 345600000).toISOString(), // 4 days from now
        status: 'completed',
        duration: 120
      },
      {
        id: '3',
        name: 'Log Rotation',
        description: 'Rotate and compress application logs to manage disk space',
        category: 'maintenance',
        schedule: 'Daily at 12:00 AM',
        lastRun: new Date(Date.now() - 43200000).toISOString(), // 12 hours ago
        nextRun: new Date(Date.now() + 43200000).toISOString(), // 12 hours from now
        status: 'completed',
        duration: 15
      },
      {
        id: '4',
        name: 'Performance Monitoring',
        description: 'Collect and analyze system performance metrics',
        category: 'monitoring',
        schedule: 'Continuous',
        lastRun: new Date(Date.now() - 300000).toISOString(), // 5 minutes ago
        nextRun: new Date(Date.now() + 300000).toISOString(), // 5 minutes from now
        status: 'running',
        duration: 5
      },
      {
        id: '5',
        name: 'Cache Cleanup',
        description: 'Clear expired cache entries and optimize memory usage',
        category: 'maintenance',
        schedule: 'Every 6 hours',
        lastRun: new Date(Date.now() - 18000000).toISOString(), // 5 hours ago
        nextRun: new Date(Date.now() + 3600000).toISOString(), // 1 hour from now
        status: 'pending'
      }
    ];

    const mockSystemHealth: SystemHealth = {
      overall: 'healthy',
      services: [
        {
          name: 'Web Application',
          status: 'online',
          uptime: 99.8,
          lastCheck: new Date().toISOString()
        },
        {
          name: 'Database',
          status: 'online',
          uptime: 99.9,
          lastCheck: new Date().toISOString()
        },
        {
          name: 'Authentication Service',
          status: 'online',
          uptime: 99.5,
          lastCheck: new Date().toISOString()
        },
        {
          name: 'File Storage',
          status: 'online',
          uptime: 99.7,
          lastCheck: new Date().toISOString()
        },
        {
          name: 'Monitoring Service',
          status: 'online',
          uptime: 98.9,
          lastCheck: new Date().toISOString()
        }
      ]
    };

    setTasks(mockTasks);
    setSystemHealth(mockSystemHealth);
    setIsLoading(false);
  }, []);

  const runTask = async (taskId: string) => {
    if (runningTasks.has(taskId)) return;
    
    setRunningTasks(prev => new Set([...prev, taskId]));
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status: 'running' } : task
    ));

    // Simulate task execution
    setTimeout(() => {
      setTasks(prev => prev.map(task => 
        task.id === taskId 
          ? { 
              ...task, 
              status: 'completed', 
              lastRun: new Date().toISOString(),
              duration: Math.floor(Math.random() * 120) + 30 
            } 
          : task
      ));
      setRunningTasks(prev => {
        const newSet = new Set(prev);
        newSet.delete(taskId);
        return newSet;
      });
    }, Math.random() * 5000 + 2000); // 2-7 seconds
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-500"><CheckCircle className="h-3 w-3 mr-1" />Completed</Badge>;
      case 'running':
        return <Badge className="bg-blue-500"><RefreshCw className="h-3 w-3 mr-1 animate-spin" />Running</Badge>;
      case 'pending':
        return <Badge variant="outline"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
      case 'failed':
        return <Badge variant="destructive"><AlertTriangle className="h-3 w-3 mr-1" />Failed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'maintenance': return <Settings className="h-4 w-4" />;
      case 'backup': return <Database className="h-4 w-4" />;
      case 'security': return <Shield className="h-4 w-4" />;
      case 'monitoring': return <BarChart3 className="h-4 w-4" />;
      default: return <Server className="h-4 w-4" />;
    }
  };

  const getServiceStatusBadge = (status: string) => {
    switch (status) {
      case 'online':
        return <Badge className="bg-green-500">Online</Badge>;
      case 'degraded':
        return <Badge className="bg-yellow-500">Degraded</Badge>;
      case 'offline':
        return <Badge variant="destructive">Offline</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="h-8 w-8 animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Operations Center</h1>
          <p className="text-muted-foreground">System maintenance and operational procedures</p>
        </div>
        <div className="flex gap-2">
          <Badge 
            variant="outline" 
            className={`gap-1 ${systemHealth.overall === 'healthy' ? 'border-green-500' : 'border-yellow-500'}`}
          >
            {systemHealth.overall === 'healthy' ? 
              <CheckCircle className="h-3 w-3 text-green-500" /> : 
              <AlertTriangle className="h-3 w-3 text-yellow-500" />
            }
            System {systemHealth.overall}
          </Badge>
        </div>
      </div>

      {systemHealth.overall !== 'healthy' && (
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>System Alert</AlertTitle>
          <AlertDescription>
            Some services are experiencing issues. Please check the service status below.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Services</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemHealth.services.filter(s => s.status === 'online').length}</div>
            <p className="text-xs text-muted-foreground">of {systemHealth.services.length} total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled Tasks</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{tasks.filter(t => t.status === 'pending').length}</div>
            <p className="text-xs text-muted-foreground">pending execution</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99.2%</div>
            <p className="text-xs text-muted-foreground">last 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Last Backup</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1h</div>
            <p className="text-xs text-muted-foreground">ago (automated)</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="tasks" className="space-y-4">
        <TabsList>
          <TabsTrigger value="tasks">Operational Tasks</TabsTrigger>
          <TabsTrigger value="services">Service Status</TabsTrigger>
          <TabsTrigger value="procedures">Procedures</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
        </TabsList>

        <TabsContent value="tasks" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Scheduled Tasks</CardTitle>
                <CardDescription>Automated operational tasks and their schedules</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tasks.map((task) => (
                    <div key={task.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-start gap-3">
                        {getCategoryIcon(task.category)}
                        <div className="space-y-1">
                          <div className="font-medium">{task.name}</div>
                          <div className="text-sm text-muted-foreground">{task.description}</div>
                          <div className="text-xs text-muted-foreground">
                            Schedule: {task.schedule}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(task.status)}
                        {task.status === 'pending' && (
                          <Button 
                            size="sm" 
                            onClick={() => runTask(task.id)}
                            disabled={runningTasks.has(task.id)}
                          >
                            Run Now
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Task History</CardTitle>
                <CardDescription>Recent task execution results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tasks.filter(t => t.status === 'completed').map((task) => (
                    <div key={`history-${task.id}`} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="space-y-1">
                        <div className="font-medium">{task.name}</div>
                        <div className="text-sm text-muted-foreground">
                          Completed {new Date(task.lastRun).toLocaleString()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{task.duration}m</div>
                        <div className="text-xs text-muted-foreground">duration</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="services">
          <Card>
            <CardHeader>
              <CardTitle>Service Health Status</CardTitle>
              <CardDescription>Current status of all system services</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {systemHealth.services.map((service, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Server className="h-5 w-5" />
                      <div>
                        <div className="font-medium">{service.name}</div>
                        <div className="text-sm text-muted-foreground">
                          Last check: {new Date(service.lastCheck).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm font-medium">{service.uptime}%</div>
                        <div className="text-xs text-muted-foreground">uptime</div>
                      </div>
                      {getServiceStatusBadge(service.status)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="procedures">
          <Card>
            <CardHeader>
              <CardTitle>Standard Operating Procedures</CardTitle>
              <CardDescription>Documentation for system maintenance and operations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    title: 'Incident Response Procedure',
                    description: 'Steps to follow when system issues are detected',
                    category: 'Emergency',
                    lastUpdated: '2024-11-15'
                  },
                  {
                    title: 'Database Backup and Recovery',
                    description: 'Procedures for backing up and restoring database data',
                    category: 'Backup',
                    lastUpdated: '2024-11-10'
                  },
                  {
                    title: 'Security Audit Checklist',
                    description: 'Regular security assessment procedures',
                    category: 'Security',
                    lastUpdated: '2024-11-08'
                  },
                  {
                    title: 'Performance Monitoring Setup',
                    description: 'Configuration and monitoring of system performance',
                    category: 'Monitoring',
                    lastUpdated: '2024-11-05'
                  },
                  {
                    title: 'Deployment Process',
                    description: 'Step-by-step deployment and rollback procedures',
                    category: 'Deployment',
                    lastUpdated: '2024-11-01'
                  }
                ].map((procedure, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5" />
                      <div>
                        <div className="font-medium">{procedure.title}</div>
                        <div className="text-sm text-muted-foreground">{procedure.description}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{procedure.category}</Badge>
                      <div className="text-xs text-muted-foreground">
                        Updated {procedure.lastUpdated}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance">
          <Card>
            <CardHeader>
              <CardTitle>Maintenance Windows</CardTitle>
              <CardDescription>Scheduled maintenance and system updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Alert>
                  <Settings className="h-4 w-4" />
                  <AlertTitle>Next Maintenance Window</AlertTitle>
                  <AlertDescription>
                    System maintenance scheduled for Sunday, November 26, 2024 at 2:00 AM - 4:00 AM UTC.
                    Expected downtime: 15 minutes.
                  </AlertDescription>
                </Alert>
                
                <div className="space-y-3">
                  <h4 className="text-sm font-medium">Maintenance History</h4>
                  {[
                    {
                      date: '2024-11-19',
                      type: 'Security Update',
                      duration: '30 minutes',
                      status: 'completed'
                    },
                    {
                      date: '2024-11-12',
                      type: 'Database Optimization',
                      duration: '45 minutes',
                      status: 'completed'
                    },
                    {
                      date: '2024-11-05',
                      type: 'System Upgrade',
                      duration: '2 hours',
                      status: 'completed'
                    }
                  ].map((maintenance, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="space-y-1">
                        <div className="font-medium">{maintenance.type}</div>
                        <div className="text-sm text-muted-foreground">{maintenance.date}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{maintenance.duration}</span>
                        <Badge className="bg-green-500">{maintenance.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}