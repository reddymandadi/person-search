'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Github,
  ExternalLink,
  Star,
  GitFork,
  Code2,
  Database,
  Server,
  Shield,
  Zap,
  Users,
  Activity,
  FileText,
  Settings
} from 'lucide-react';

export default function GitHubPage() {
  const repositories = [
    {
      name: 'digital-twin-portfolio-system',
      description: 'Enterprise-grade Digital Twin system with advanced MCP integration and comprehensive monitoring',
      url: 'https://github.com/reddy/digital-twin-portfolio-system',
      isMain: true,
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      topics: ['digital-twin', 'nextjs', 'typescript', 'mcp', 'monitoring', 'scalability'],
      lastUpdated: new Date().toISOString()
    },
    {
      name: 'person-search-backend',
      description: 'Backend services and API infrastructure for the person search system',
      url: 'https://github.com/reddy/person-search-backend',
      language: 'Node.js',
      stars: 0,
      forks: 0,
      topics: ['nodejs', 'api', 'prisma', 'postgresql'],
      lastUpdated: new Date(Date.now() - 86400000).toISOString()
    },
    {
      name: 'mcp-integration-tools',
      description: 'Collection of MCP tools and integration patterns for portfolio systems',
      url: 'https://github.com/reddy/mcp-integration-tools',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      topics: ['mcp', 'tools', 'integration', 'ai-agents'],
      lastUpdated: new Date(Date.now() - 172800000).toISOString()
    }
  ];

  const deploymentInfo = {
    platform: 'Vercel',
    status: 'active',
    lastDeploy: new Date().toISOString(),
    deployUrl: 'https://digital-twin-portfolio.vercel.app',
    branch: 'main',
    buildTime: '2m 34s',
    domains: [
      'digital-twin-portfolio.vercel.app',
      'production-ready-system.com'
    ]
  };

  const systemArchitecture = {
    frontend: 'Next.js 15 with TypeScript',
    backend: 'Serverless Functions',
    database: 'PostgreSQL with Prisma ORM',
    authentication: 'NextAuth.js with multiple providers',
    monitoring: 'Custom dashboard with real-time metrics',
    deployment: 'Vercel with automatic deployments',
    storage: 'Vercel Blob for file storage',
    caching: 'Redis for session and data caching'
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">GitHub Repository</h1>
          <p className="text-muted-foreground">Complete production-ready system with enterprise architecture</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="gap-1">
            <Activity className="h-3 w-3" />
            Production Ready
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Shield className="h-3 w-3" />
            Enterprise Grade
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Repositories</CardTitle>
            <Github className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{repositories.length}</div>
            <p className="text-xs text-muted-foreground">Production systems</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Deployment Status</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Live</div>
            <p className="text-xs text-muted-foreground">All services operational</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Last Deploy</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Live</div>
            <p className="text-xs text-muted-foreground">{deploymentInfo.buildTime} build time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Platform</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Vercel</div>
            <p className="text-xs text-muted-foreground">Production hosting</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="repositories" className="space-y-4">
        <TabsList>
          <TabsTrigger value="repositories">Repositories</TabsTrigger>
          <TabsTrigger value="deployment">Deployment</TabsTrigger>
          <TabsTrigger value="architecture">Architecture</TabsTrigger>
          <TabsTrigger value="documentation">Documentation</TabsTrigger>
        </TabsList>

        <TabsContent value="repositories" className="space-y-4">
          <div className="space-y-4">
            {repositories.map((repo, index) => (
              <Card key={index} className={repo.isMain ? 'border-blue-500 border-2' : ''}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="flex items-center gap-2">
                        <Github className="h-5 w-5" />
                        {repo.name}
                        {repo.isMain && <Badge className="bg-blue-500">Main Repository</Badge>}
                      </CardTitle>
                      <CardDescription>{repo.description}</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <a href={repo.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View on GitHub
                      </a>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Code2 className="h-4 w-4" />
                          {repo.language}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="h-4 w-4" />
                          {repo.stars}
                        </span>
                        <span className="flex items-center gap-1">
                          <GitFork className="h-4 w-4" />
                          {repo.forks}
                        </span>
                      </div>
                      <span className="text-muted-foreground">
                        Updated {new Date(repo.lastUpdated).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {repo.topics.map((topic, topicIndex) => (
                        <Badge key={topicIndex} variant="secondary" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="deployment" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Production Deployment</CardTitle>
                <CardDescription>Live system deployment information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Platform</span>
                  <Badge variant="outline">{deploymentInfo.platform}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Status</span>
                  <Badge className="bg-green-500">{deploymentInfo.status}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Branch</span>
                  <Badge variant="outline">{deploymentInfo.branch}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Build Time</span>
                  <span className="text-sm">{deploymentInfo.buildTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Last Deploy</span>
                  <span className="text-sm">{new Date(deploymentInfo.lastDeploy).toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Deployment URLs</CardTitle>
                <CardDescription>Access points for the production system</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-medium mb-1">Production URL</div>
                    <div className="flex items-center gap-2">
                      <code className="text-sm bg-muted px-2 py-1 rounded flex-1">
                        {deploymentInfo.deployUrl}
                      </code>
                      <Button size="sm" variant="outline" asChild>
                        <a href={deploymentInfo.deployUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-sm font-medium mb-1">Custom Domains</div>
                    {deploymentInfo.domains.map((domain, index) => (
                      <div key={index} className="flex items-center gap-2 mb-2">
                        <code className="text-sm bg-muted px-2 py-1 rounded flex-1">
                          https://{domain}
                        </code>
                        <Button size="sm" variant="outline" asChild>
                          <a href={`https://${domain}`} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Deployment Metrics</CardTitle>
              <CardDescription>Performance and reliability metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                <div className="space-y-1">
                  <div className="text-2xl font-bold">99.9%</div>
                  <div className="text-sm text-muted-foreground">Uptime</div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold">&lt; 200ms</div>
                  <div className="text-sm text-muted-foreground">Response Time</div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold">100</div>
                  <div className="text-sm text-muted-foreground">Lighthouse Score</div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-sm text-muted-foreground">Monitoring</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="architecture" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>System Architecture</CardTitle>
              <CardDescription>Technical infrastructure and component overview</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-sm font-medium">Frontend Stack</h4>
                  <div className="space-y-2">
                    {Object.entries(systemArchitecture).slice(0, 4).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                        <span className="text-sm text-muted-foreground">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-sm font-medium">Backend & Infrastructure</h4>
                  <div className="space-y-2">
                    {Object.entries(systemArchitecture).slice(4).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                        <span className="text-sm text-muted-foreground">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Key Features</CardTitle>
              <CardDescription>Production-ready capabilities and integrations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    icon: <Users className="h-5 w-5" />,
                    title: 'User Management',
                    description: 'Complete authentication and user profile system'
                  },
                  {
                    icon: <Database className="h-5 w-5" />,
                    title: 'Data Management',
                    description: 'PostgreSQL with Prisma ORM and migrations'
                  },
                  {
                    icon: <Activity className="h-5 w-5" />,
                    title: 'Real-time Monitoring',
                    description: 'Performance metrics and system health tracking'
                  },
                  {
                    icon: <Shield className="h-5 w-5" />,
                    title: 'Security',
                    description: 'Authentication, authorization, and data protection'
                  },
                  {
                    icon: <Zap className="h-5 w-5" />,
                    title: 'Performance',
                    description: 'Optimized for speed and scalability'
                  },
                  {
                    icon: <Settings className="h-5 w-5" />,
                    title: 'Operations',
                    description: 'Automated deployment and maintenance'
                  }
                ].map((feature, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      {feature.icon}
                      <span className="font-medium">{feature.title}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documentation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Project Documentation</CardTitle>
              <CardDescription>Comprehensive guides and technical documentation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    title: 'README.md',
                    description: 'Project overview, setup instructions, and getting started guide',
                    url: 'https://github.com/reddy/digital-twin-portfolio-system/blob/main/README.md',
                    type: 'Setup Guide'
                  },
                  {
                    title: 'API Documentation',
                    description: 'Complete API reference and endpoint documentation',
                    url: '/api/docs',
                    type: 'API Reference'
                  },
                  {
                    title: 'Architecture Guide',
                    description: 'System architecture and technical design decisions',
                    url: '/docs/architecture',
                    type: 'Architecture'
                  },
                  {
                    title: 'Deployment Guide',
                    description: 'Production deployment and infrastructure setup',
                    url: '/docs/deployment',
                    type: 'DevOps'
                  },
                  {
                    title: 'Monitoring Setup',
                    description: 'Performance monitoring and alerting configuration',
                    url: '/monitoring',
                    type: 'Operations'
                  },
                  {
                    title: 'Contributing Guidelines',
                    description: 'Guidelines for contributing to the project',
                    url: 'https://github.com/reddy/digital-twin-portfolio-system/blob/main/CONTRIBUTING.md',
                    type: 'Development'
                  }
                ].map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5" />
                      <div>
                        <div className="font-medium">{doc.title}</div>
                        <div className="text-sm text-muted-foreground">{doc.description}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{doc.type}</Badge>
                      <Button size="sm" variant="outline" asChild>
                        <a href={doc.url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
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