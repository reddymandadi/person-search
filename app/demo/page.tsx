'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Play,
  User,
  Search,
  Database,
  Shield,
  Monitor,
  Zap,
  Code2,
  Globe,
  ChevronRight,
  ExternalLink,
  Check,
  Activity,
  BarChart3,
  Settings,
  Users,
  TrendingUp
} from 'lucide-react';
import { useState, useEffect } from 'react';

export default function DemoPage() {
  const [currentDemo, setCurrentDemo] = useState('overview');
  const [demoStats, setDemoStats] = useState({
    totalUsers: 1247,
    searchesPerformed: 23456,
    systemUptime: 99.97,
    responseTime: 145
  });

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setDemoStats(prev => ({
        ...prev,
        searchesPerformed: prev.searchesPerformed + Math.floor(Math.random() * 3),
        responseTime: 120 + Math.floor(Math.random() * 50)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      id: 'search',
      icon: Search,
      title: 'Advanced Search',
      description: 'Powerful search capabilities with real-time filtering and suggestions',
      demo: '/user-search-demo',
      highlights: ['Instant results', 'Smart filtering', 'Fuzzy matching', 'Sort by relevance']
    },
    {
      id: 'management',
      icon: User,
      title: 'User Management',
      description: 'Complete CRUD operations for user profiles with validation',
      demo: '/user-management-demo',
      highlights: ['Real-time validation', 'Bulk operations', 'Profile editing', 'Role management']
    },
    {
      id: 'security',
      icon: Shield,
      title: 'Security Features',
      description: 'Enterprise-grade security with authentication and authorization',
      demo: '/security-demo',
      highlights: ['OAuth integration', 'Role-based access', 'Audit logging', 'Data encryption']
    },
    {
      id: 'monitoring',
      icon: Monitor,
      title: 'System Monitoring',
      description: 'Real-time monitoring dashboard with performance metrics',
      demo: '/monitoring',
      highlights: ['Live metrics', 'Performance alerts', 'System health', 'Usage analytics']
    },
    {
      id: 'scalability',
      icon: Zap,
      title: 'Scalability Testing',
      description: 'Load testing and auto-scaling capabilities for enterprise use',
      demo: '/scalability',
      highlights: ['Load testing', 'Auto-scaling', 'Performance tuning', 'Resource optimization']
    },
    {
      id: 'mcp',
      icon: Code2,
      title: 'MCP Integration',
      description: 'Model Context Protocol integration for AI-driven operations',
      demo: '/mcp-integration',
      highlights: ['Tool calling', 'AI agents', 'Workflow automation', 'Real-time execution']
    }
  ];

  const technicalSpecs = [
    { label: 'Frontend Framework', value: 'Next.js 15 with TypeScript' },
    { label: 'Backend Architecture', value: 'Serverless API Routes' },
    { label: 'Database', value: 'PostgreSQL with Prisma ORM' },
    { label: 'Authentication', value: 'NextAuth.js with OAuth' },
    { label: 'Deployment', value: 'Vercel with CI/CD' },
    { label: 'Monitoring', value: 'Custom telemetry and analytics' },
    { label: 'UI Components', value: 'shadcn/ui with Tailwind CSS' },
    { label: 'Performance', value: 'Optimized for &lt;200ms response times' }
  ];

  const demoScenarios = [
    {
      id: 'user-journey',
      title: 'Complete User Journey',
      description: 'Experience the full user workflow from search to management',
      steps: [
        'Search for users with advanced filters',
        'View detailed user profiles',
        'Edit and update user information',
        'Monitor system performance',
        'Execute MCP tools for automation'
      ],
      duration: '5 minutes',
      complexity: 'Beginner'
    },
    {
      id: 'admin-workflow',
      title: 'Administrative Operations',
      description: 'Explore administrative features and system management',
      steps: [
        'Access monitoring dashboard',
        'Review system performance metrics',
        'Execute load testing scenarios',
        'Manage user permissions',
        'Configure system settings'
      ],
      duration: '8 minutes',
      complexity: 'Intermediate'
    },
    {
      id: 'developer-demo',
      title: 'Developer Features',
      description: 'Technical demonstration of architecture and integrations',
      steps: [
        'Review MCP tool implementations',
        'Execute database operations',
        'Test API endpoints',
        'Analyze performance metrics',
        'Explore codebase structure'
      ],
      duration: '12 minutes',
      complexity: 'Advanced'
    }
  ];

  const performanceMetrics = [
    { metric: 'Page Load Time', value: '< 1.2s', status: 'excellent' },
    { metric: 'Time to Interactive', value: '< 2.1s', status: 'good' },
    { metric: 'Cumulative Layout Shift', value: '< 0.1', status: 'excellent' },
    { metric: 'First Contentful Paint', value: '< 0.8s', status: 'excellent' },
    { metric: 'Largest Contentful Paint', value: '< 1.5s', status: 'excellent' },
    { metric: 'Database Query Time', value: '< 150ms', status: 'good' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'text-green-600 bg-green-50';
      case 'good': return 'text-blue-600 bg-blue-50';
      case 'warning': return 'text-yellow-600 bg-yellow-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Interactive System Demo</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Experience the full capabilities of our enterprise digital twin system with real-time demonstrations, 
          performance metrics, and interactive features.
        </p>
        <div className="flex justify-center gap-4">
          <Badge variant="outline" className="gap-1">
            <Activity className="h-3 w-3" />
            Live System
          </Badge>
          <Badge variant="outline" className="gap-1">
            <TrendingUp className="h-3 w-3" />
            Real-time Data
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Shield className="h-3 w-3" />
            Production Ready
          </Badge>
        </div>
      </div>

      {/* Real-time Statistics */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
        <CardHeader>
          <CardTitle className="text-center">Live System Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <div className="text-2xl font-bold text-blue-600">{demoStats.totalUsers.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Total Users</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <div className="text-2xl font-bold text-green-600">{demoStats.searchesPerformed.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Searches Performed</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <div className="text-2xl font-bold text-purple-600">{demoStats.systemUptime}%</div>
              <div className="text-sm text-muted-foreground">System Uptime</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <div className="text-2xl font-bold text-orange-600">{demoStats.responseTime}ms</div>
              <div className="text-sm text-muted-foreground">Avg Response Time</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={currentDemo} onValueChange={setCurrentDemo} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="scenarios">Scenarios</TabsTrigger>
          <TabsTrigger value="technical">Technical</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  System Architecture
                </CardTitle>
                <CardDescription>
                  Modern, scalable architecture built for enterprise performance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Frontend (Next.js 15)</span>
                    <Badge variant="secondary">React 18</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>API Layer (Serverless)</span>
                    <Badge variant="secondary">Edge Functions</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Database (PostgreSQL)</span>
                    <Badge variant="secondary">Prisma ORM</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Authentication (NextAuth)</span>
                    <Badge variant="secondary">OAuth 2.0</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Deployment (Vercel)</span>
                    <Badge variant="secondary">CI/CD</Badge>
                  </div>
                </div>
                <Button className="w-full" asChild>
                  <a href="/technical-overview">
                    View Technical Details
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Performance Metrics
                </CardTitle>
                <CardDescription>
                  Real-time performance indicators and system health
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {performanceMetrics.slice(0, 4).map((metric) => (
                    <div key={metric.metric} className="flex items-center justify-between">
                      <span className="text-sm">{metric.metric}</span>
                      <Badge className={getStatusColor(metric.status)}>
                        {metric.value}
                      </Badge>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full" asChild>
                  <a href="/monitoring">
                    View Full Metrics Dashboard
                    <ExternalLink className="h-4 w-4 ml-1" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Quick Start Demo</CardTitle>
              <CardDescription>
                Get started with a guided tour of the main features
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button size="lg" className="h-auto p-4 flex flex-col items-start" asChild>
                  <a href="/">
                    <Search className="h-6 w-6 mb-2" />
                    <span className="font-medium">Try User Search</span>
                    <span className="text-sm opacity-75">Search and filter user profiles</span>
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="h-auto p-4 flex flex-col items-start" asChild>
                  <a href="/monitoring">
                    <Monitor className="h-6 w-6 mb-2" />
                    <span className="font-medium">View Monitoring</span>
                    <span className="text-sm opacity-75">Real-time system metrics</span>
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="h-auto p-4 flex flex-col items-start" asChild>
                  <a href="/mcp-integration">
                    <Code2 className="h-6 w-6 mb-2" />
                    <span className="font-medium">Explore MCP</span>
                    <span className="text-sm opacity-75">AI tool integration</span>
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="features" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature) => {
              const IconComponent = feature.icon;
              return (
                <Card key={feature.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-blue-100">
                        <IconComponent className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{feature.title}</CardTitle>
                        <CardDescription>{feature.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-2">
                      {feature.highlights.map((highlight) => (
                        <div key={highlight} className="flex items-center gap-2 text-sm">
                          <Check className="h-3 w-3 text-green-500" />
                          {highlight}
                        </div>
                      ))}
                    </div>
                    <Button className="w-full" asChild>
                      <a href={feature.demo}>
                        <Play className="h-4 w-4 mr-2" />
                        Try Demo
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="scenarios" className="space-y-4">
          <div className="space-y-6">
            {demoScenarios.map((scenario) => (
              <Card key={scenario.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{scenario.title}</CardTitle>
                      <CardDescription className="mt-1">{scenario.description}</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="outline">{scenario.duration}</Badge>
                      <Badge variant={scenario.complexity === 'Advanced' ? 'destructive' : 
                                   scenario.complexity === 'Intermediate' ? 'default' : 'secondary'}>
                        {scenario.complexity}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Demo Steps</h4>
                    <ol className="space-y-2">
                      {scenario.steps.map((step, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </span>
                          <span className="text-sm">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <Button className="w-full">
                    <Play className="h-4 w-4 mr-2" />
                    Start {scenario.title} Demo
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="technical" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Technical Specifications</CardTitle>
                <CardDescription>
                  Detailed technical implementation and architecture
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {technicalSpecs.map((spec) => (
                    <div key={spec.label} className="flex justify-between items-center py-2 border-b last:border-b-0">
                      <span className="font-medium text-sm">{spec.label}</span>
                      <span className="text-sm text-muted-foreground text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Benchmarks</CardTitle>
                <CardDescription>
                  Comprehensive performance metrics and optimization results
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {performanceMetrics.map((metric) => (
                    <div key={metric.metric} className="flex justify-between items-center py-2">
                      <span className="text-sm">{metric.metric}</span>
                      <Badge className={getStatusColor(metric.status)}>
                        {metric.value}
                      </Badge>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4" asChild>
                  <a href="/scalability">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Load Testing Results
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Developer Resources</CardTitle>
              <CardDescription>
                Resources for developers to understand and extend the system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Button variant="outline" className="h-auto p-4 flex flex-col items-start" asChild>
                  <a href="https://github.com/reddy/person-search" target="_blank" rel="noopener noreferrer">
                    <Code2 className="h-5 w-5 mb-2" />
                    <span className="font-medium">Source Code</span>
                    <span className="text-xs text-muted-foreground">GitHub Repository</span>
                  </a>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-start" asChild>
                  <a href="/technical-overview">
                    <Settings className="h-5 w-5 mb-2" />
                    <span className="font-medium">API Docs</span>
                    <span className="text-xs text-muted-foreground">Technical Details</span>
                  </a>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-start" asChild>
                  <a href="/mcp-setup">
                    <Activity className="h-5 w-5 mb-2" />
                    <span className="font-medium">MCP Setup</span>
                    <span className="text-xs text-muted-foreground">Integration Guide</span>
                  </a>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-start" asChild>
                  <a href="/operations">
                    <Users className="h-5 w-5 mb-2" />
                    <span className="font-medium">Operations</span>
                    <span className="text-xs text-muted-foreground">Production Guide</span>
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}