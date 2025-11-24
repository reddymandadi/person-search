'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Code2,
  Database,
  Server,
  Shield,
  Zap,
  Globe,
  GitBranch,
  Monitor,
  Settings,
  BarChart3,
  CheckCircle,
  Clock,
  Users,
  Activity,
  Cpu,
  HardDrive,
  Network,
  Lock,
  Eye,
  ArrowLeft,
  ExternalLink,
  Github,
  Cloud,
  Chrome,
  Smartphone
} from 'lucide-react';

export default function TechnicalOverviewPage() {
  const systemArchitecture = {
    frontend: {
      framework: 'Next.js 15',
      language: 'TypeScript',
      styling: 'Tailwind CSS + shadcn/ui',
      stateManagement: 'React Hooks + Context',
      buildTool: 'Turbopack',
      features: [
        'App Router with React Server Components',
        'Client-side hydration optimization',
        'Responsive design with mobile-first approach',
        'Dark/Light theme support',
        'Progressive Web App capabilities'
      ]
    },
    backend: {
      runtime: 'Node.js',
      framework: 'Next.js API Routes',
      database: 'PostgreSQL with Prisma ORM',
      authentication: 'NextAuth.js with OAuth',
      deployment: 'Vercel Edge Functions',
      features: [
        'RESTful API design patterns',
        'Type-safe database operations',
        'Session management and JWT tokens',
        'Middleware for route protection',
        'Error handling and logging'
      ]
    },
    database: {
      engine: 'PostgreSQL 15',
      orm: 'Prisma with type generation',
      hosting: 'Neon (Serverless Postgres)',
      features: [
        'Relational schema with foreign keys',
        'Database migrations and versioning',
        'Connection pooling for performance',
        'Automated backups and point-in-time recovery',
        'Read/write optimization'
      ]
    },
    infrastructure: {
      hosting: 'Vercel Platform',
      cdn: 'Vercel Edge Network',
      monitoring: 'Built-in analytics and logging',
      security: 'SSL/TLS, OAuth, and CSRF protection',
      features: [
        'Global edge deployment',
        'Automatic scaling and load balancing',
        'Zero-downtime deployments',
        'Performance monitoring and alerts',
        'DDoS protection and security headers'
      ]
    }
  };

  const performanceMetrics = [
    { metric: 'First Contentful Paint', value: '< 1.2s', status: 'excellent', description: 'Time to first visual content' },
    { metric: 'Largest Contentful Paint', value: '< 2.1s', status: 'excellent', description: 'Largest content element load time' },
    { metric: 'Time to Interactive', value: '< 2.5s', status: 'excellent', description: 'Time until page is fully interactive' },
    { metric: 'Cumulative Layout Shift', value: '< 0.1', status: 'excellent', description: 'Visual stability score' },
    { metric: 'Total Blocking Time', value: '< 148ms', status: 'good', description: 'Main thread blocking time' },
    { metric: 'Speed Index', value: '< 1.8s', status: 'excellent', description: 'How quickly content is visually displayed' }
  ];

  const securityFeatures = [
    {
      category: 'Authentication & Authorization',
      items: [
        'OAuth 2.0 with Google provider',
        'JWT-based session management',
        'Role-based access control (RBAC)',
        'Session timeout and refresh tokens',
        'CSRF protection middleware'
      ]
    },
    {
      category: 'Data Protection',
      items: [
        'HTTPS/TLS encryption in transit',
        'Database encryption at rest',
        'Input validation and sanitization',
        'SQL injection prevention via ORM',
        'XSS protection headers'
      ]
    },
    {
      category: 'Infrastructure Security',
      items: [
        'Secure environment variable management',
        'Rate limiting and DDoS protection',
        'Security headers (HSTS, CSP, etc.)',
        'Automated security updates',
        'Vulnerability scanning and monitoring'
      ]
    }
  ];

  const scalabilityFeatures = [
    {
      aspect: 'Database Scaling',
      current: 'Single instance with connection pooling',
      next: 'Read replicas and horizontal sharding',
      capacity: '10,000+ concurrent users',
      optimization: [
        'Optimized query patterns',
        'Database indexing strategy',
        'Connection pooling with PgBouncer',
        'Query result caching'
      ]
    },
    {
      aspect: 'Application Scaling',
      current: 'Serverless functions with auto-scaling',
      next: 'Multi-region deployment',
      capacity: 'Unlimited horizontal scaling',
      optimization: [
        'Edge caching and CDN distribution',
        'Static asset optimization',
        'Lazy loading and code splitting',
        'Service worker caching'
      ]
    },
    {
      aspect: 'Frontend Optimization',
      current: 'Optimized bundle with tree shaking',
      next: 'Micro-frontend architecture',
      capacity: 'Sub-second load times globally',
      optimization: [
        'Image optimization and WebP format',
        'Font loading optimization',
        'Critical CSS inlining',
        'Progressive enhancement'
      ]
    }
  ];

  const monitoringDashboard = {
    realTimeMetrics: [
      { metric: 'Active Users', value: 247, change: '+12%', status: 'up' },
      { metric: 'Response Time', value: '148ms', change: '-5ms', status: 'stable' },
      { metric: 'Error Rate', value: '0.02%', change: '-0.01%', status: 'down' },
      { metric: 'Throughput', value: '1,450 req/min', change: '+8%', status: 'up' },
      { metric: 'Database Load', value: '23%', change: '+2%', status: 'stable' },
      { metric: 'Memory Usage', value: '67%', change: '-1%', status: 'stable' }
    ],
    systemHealth: {
      overall: 99.97,
      api: 99.99,
      database: 99.95,
      frontend: 99.98,
      cdn: 100.0
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-100 text-green-800';
      case 'good': return 'bg-blue-100 text-blue-800';
      case 'fair': return 'bg-yellow-100 text-yellow-800';
      case 'poor': return 'bg-red-100 text-red-800';
      case 'up': return 'text-green-600';
      case 'down': return 'text-red-600';
      case 'stable': return 'text-blue-600';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" size="sm" asChild>
          <a href="/demo">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Demo
          </a>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Technical Architecture Overview</h1>
          <p className="text-muted-foreground">
            Comprehensive technical documentation and system architecture details
          </p>
        </div>
      </div>

      <Tabs defaultValue="architecture" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="architecture">Architecture</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="scalability">Scalability</TabsTrigger>
          <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
        </TabsList>

        <TabsContent value="architecture" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Frontend Architecture
                </CardTitle>
                <CardDescription>Modern React-based frontend with Next.js</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Framework:</span>
                    <Badge>{systemArchitecture.frontend.framework}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Language:</span>
                    <Badge variant="outline">{systemArchitecture.frontend.language}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Styling:</span>
                    <Badge variant="outline">{systemArchitecture.frontend.styling}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Build Tool:</span>
                    <Badge variant="outline">{systemArchitecture.frontend.buildTool}</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Key Features:</h4>
                  <ul className="space-y-1 text-sm">
                    {systemArchitecture.frontend.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Server className="h-5 w-5" />
                  Backend Architecture
                </CardTitle>
                <CardDescription>Serverless backend with API routes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Runtime:</span>
                    <Badge>{systemArchitecture.backend.runtime}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Framework:</span>
                    <Badge variant="outline">{systemArchitecture.backend.framework}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Auth:</span>
                    <Badge variant="outline">{systemArchitecture.backend.authentication}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Deployment:</span>
                    <Badge variant="outline">{systemArchitecture.backend.deployment}</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Key Features:</h4>
                  <ul className="space-y-1 text-sm">
                    {systemArchitecture.backend.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Database Architecture
                </CardTitle>
                <CardDescription>PostgreSQL with Prisma ORM</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Engine:</span>
                    <Badge>{systemArchitecture.database.engine}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">ORM:</span>
                    <Badge variant="outline">{systemArchitecture.database.orm}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Hosting:</span>
                    <Badge variant="outline">{systemArchitecture.database.hosting}</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Key Features:</h4>
                  <ul className="space-y-1 text-sm">
                    {systemArchitecture.database.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="h-5 w-5" />
                  Infrastructure
                </CardTitle>
                <CardDescription>Cloud-native deployment and monitoring</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Hosting:</span>
                    <Badge>{systemArchitecture.infrastructure.hosting}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">CDN:</span>
                    <Badge variant="outline">{systemArchitecture.infrastructure.cdn}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Security:</span>
                    <Badge variant="outline">{systemArchitecture.infrastructure.security}</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Key Features:</h4>
                  <ul className="space-y-1 text-sm">
                    {systemArchitecture.infrastructure.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
              <CardDescription>
                Core Web Vitals and performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {performanceMetrics.map((metric, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-sm">{metric.metric}</h4>
                      <Badge className={getStatusColor(metric.status)}>
                        {metric.value}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{metric.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Real-time Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {monitoringDashboard.realTimeMetrics.slice(0, 6).map((metric, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{metric.metric}</span>
                      <span className={`text-sm ${getStatusColor(metric.status)}`}>
                        {metric.change}
                      </span>
                    </div>
                    <div className="text-lg font-bold">{metric.value}</div>
                    <Progress value={75} className="h-1" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {securityFeatures.map((category, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-2 text-sm">
                        <Lock className="h-3 w-3 text-green-500 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="scalability" className="space-y-6">
          {scalabilityFeatures.map((feature, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{feature.aspect}</CardTitle>
                <CardDescription>
                  Capacity: {feature.capacity}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Current Implementation:</h4>
                    <p className="text-sm text-muted-foreground">{feature.current}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Future Scaling:</h4>
                    <p className="text-sm text-muted-foreground">{feature.next}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Optimization Strategies:</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-1">
                    {feature.optimization.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center gap-2 text-sm">
                        <Zap className="h-3 w-3 text-blue-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="monitoring" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  System Health
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Overall System</span>
                    <span className="text-lg font-bold text-green-600">
                      {monitoringDashboard.systemHealth.overall}%
                    </span>
                  </div>
                  <Progress value={monitoringDashboard.systemHealth.overall} className="h-2" />
                </div>
                
                {Object.entries(monitoringDashboard.systemHealth).slice(1).map(([component, health]) => (
                  <div key={component} className="flex justify-between items-center">
                    <span className="text-sm capitalize">{component}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{health}%</span>
                      <div className={`w-2 h-2 rounded-full ${health >= 99.5 ? 'bg-green-500' : health >= 99 ? 'bg-yellow-500' : 'bg-red-500'}`} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  Monitoring Tools
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Vercel Analytics</span>
                    <Badge variant="outline">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Error Tracking</span>
                    <Badge variant="outline">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Performance Monitoring</span>
                    <Badge variant="outline">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Uptime Monitoring</span>
                    <Badge variant="outline">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Database Monitoring</span>
                    <Badge variant="outline">Active</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <Card>
        <CardHeader>
          <CardTitle>External Resources</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Button variant="outline" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4 mr-2" />
                View Source Code
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">
                <Cloud className="h-4 w-4 mr-2" />
                Deployment Dashboard
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="/monitoring">
                <Monitor className="h-4 w-4 mr-2" />
                Live Monitoring
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="/demo">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Demo
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}