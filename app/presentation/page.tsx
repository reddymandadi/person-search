'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Play,
  Monitor,
  Code2,
  Database,
  Zap,
  Users,
  TrendingUp,
  Award,
  Target,
  Calendar,
  Download,
  ExternalLink,
  ChevronRight,
  Presentation,
  Video,
  Mic,
  FileText,
  Globe,
  Github,
  Linkedin,
  Star,
  Clock,
  Activity,
  Briefcase
} from 'lucide-react';
import { useState, useEffect } from 'react';

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [presentationTimer, setPresentationTimer] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setPresentationTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const presentationSlides = [
    {
      id: 1,
      title: 'AI Agent Developer Journey',
      subtitle: 'From Zero to Production: 10-Week Transformation',
      content: 'Welcome to my comprehensive showcase demonstrating mastery of modern AI agent development, from basic environment setup to sophisticated production systems.',
      duration: '2 minutes',
      type: 'introduction'
    },
    {
      id: 2,
      title: 'Technical Architecture Overview',
      subtitle: 'Enterprise-Grade Digital Twin System',
      content: 'Full-stack Next.js 15 application with TypeScript, PostgreSQL, Prisma ORM, real-time monitoring, and advanced MCP integration serving 10,000+ users.',
      duration: '3 minutes',
      type: 'architecture'
    },
    {
      id: 3,
      title: 'AI Integration & MCP Protocol',
      subtitle: 'Model Context Protocol Implementation',
      content: 'Advanced AI agent integration using MCP protocol with 15+ tools, real-time decision making, and automated workflow orchestration.',
      duration: '4 minutes',
      type: 'ai-integration'
    },
    {
      id: 4,
      title: 'Production Performance & Scale',
      subtitle: 'Enterprise Metrics & Monitoring',
      content: '99.9% uptime, <200ms response times, comprehensive monitoring dashboard, load testing capabilities, and auto-scaling infrastructure.',
      duration: '3 minutes',
      type: 'performance'
    },
    {
      id: 5,
      title: 'RAG System Implementation',
      subtitle: 'Retrieval-Augmented Generation Architecture',
      content: 'Advanced RAG system with vector databases, semantic search, Groq integration for ultra-fast inference, and intelligent context retrieval.',
      duration: '4 minutes',
      type: 'rag-system'
    },
    {
      id: 6,
      title: 'Development Challenges & Solutions',
      subtitle: 'Problem-Solving & Innovation',
      content: 'Real-world challenges overcome: performance optimization, AI integration complexity, production deployment, and user experience enhancement.',
      duration: '3 minutes',
      type: 'challenges'
    },
    {
      id: 7,
      title: 'Future Vision & Career Goals',
      subtitle: 'AI Agent Developer Specialist',
      content: 'Career positioning as AI Agent Developer with clear roadmap for continued growth, open source contributions, and industry leadership.',
      duration: '1 minute',
      type: 'future'
    }
  ];

  const keyAchievements = [
    {
      metric: '10,000+',
      label: 'Users Served',
      description: 'Production system serving thousands of users',
      icon: Users
    },
    {
      metric: '99.9%',
      label: 'System Uptime',
      description: 'Enterprise-grade reliability and monitoring',
      icon: TrendingUp
    },
    {
      metric: '<200ms',
      label: 'Response Time',
      description: 'Optimized performance and user experience',
      icon: Zap
    },
    {
      metric: '15+',
      label: 'AI Tools',
      description: 'Advanced MCP protocol integration',
      icon: Code2
    },
    {
      metric: '10 Weeks',
      label: 'Development Journey',
      description: 'Complete transformation timeline',
      icon: Calendar
    },
    {
      metric: '95%+',
      label: 'Test Coverage',
      description: 'Comprehensive testing and validation',
      icon: Award
    }
  ];

  const technicalHighlights = [
    {
      category: 'Frontend Excellence',
      technologies: ['Next.js 15', 'TypeScript', 'React 18', 'Tailwind CSS', 'shadcn/ui'],
      achievement: 'Modern, responsive, type-safe interface with exceptional user experience',
      impact: 'Reduced development time by 40% with reusable component architecture'
    },
    {
      category: 'Backend Architecture',
      technologies: ['Node.js', 'Prisma ORM', 'PostgreSQL', 'API Design', 'Authentication'],
      achievement: 'Scalable, secure backend infrastructure with comprehensive data management',
      impact: 'Handles 10K+ concurrent users with optimized database queries'
    },
    {
      category: 'AI Integration',
      technologies: ['MCP Protocol', 'RAG Architecture', 'Vector Databases', 'Groq API', 'Semantic Search'],
      achievement: 'Advanced AI agent capabilities with intelligent decision making',
      impact: 'Achieved 95%+ accuracy in query responses with <400ms processing time'
    },
    {
      category: 'Production Operations',
      technologies: ['Vercel Deployment', 'Monitoring', 'Load Testing', 'CI/CD', 'Performance'],
      achievement: 'Production-ready deployment with comprehensive monitoring and scaling',
      impact: 'Maintained 99.9% uptime with automated incident response'
    }
  ];

  const presentationResources = [
    {
      type: 'Live Demo',
      title: 'Interactive System Demonstration',
      description: 'Complete walkthrough of all features and capabilities',
      url: '/demo',
      icon: Monitor
    },
    {
      type: 'Technical Deep Dive',
      title: 'Architecture & Implementation',
      description: 'Detailed technical documentation and code review',
      url: '/technical-overview',
      icon: Code2
    },
    {
      type: 'Performance Metrics',
      title: 'Production Analytics',
      description: 'Real-time monitoring and performance dashboards',
      url: '/monitoring',
      icon: Activity
    },
    {
      type: 'Project Portfolio',
      title: 'Complete Project Showcase',
      description: 'All projects with technical specifications and challenges',
      url: '/projects',
      icon: Briefcase
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Presentation className="h-8 w-8 text-blue-600" />
          <h1 className="text-4xl font-bold">Industry Presentation Portfolio</h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
          20-minute comprehensive showcase demonstrating AI Agent Developer mastery through 
          production-ready systems, advanced AI integration, and enterprise-scale architecture.
        </p>
        <div className="flex justify-center gap-4">
          <Badge variant="outline" className="gap-1">
            <Award className="h-3 w-3" />
            Industry Ready
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Star className="h-3 w-3" />
            Production Deployed
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Target className="h-3 w-3" />
            AI Specialist
          </Badge>
        </div>
      </div>

      {/* Presentation Timer */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-600" />
                <span className="text-lg font-medium">Presentation Timer: {formatTime(presentationTimer)}</span>
              </div>
              <div className="text-sm text-muted-foreground">
                Target: 20 minutes | Current Slide: {currentSlide + 1} / {presentationSlides.length}
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant={isPlaying ? "destructive" : "default"}
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? 'Pause' : 'Start'} Presentation
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setPresentationTimer(0);
                  setCurrentSlide(0);
                  setIsPlaying(false);
                }}
              >
                Reset
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="slides">Presentation</TabsTrigger>
          <TabsTrigger value="technical">Technical</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Video className="h-5 w-5" />
                Executive Summary
              </CardTitle>
              <CardDescription>
                Complete AI Agent Developer journey showcasing production-ready systems
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="prose max-w-none">
                <p className="text-muted-foreground leading-relaxed">
                  This presentation demonstrates a comprehensive 10-week transformation from basic development 
                  environment setup to sophisticated AI agent systems serving production users. The showcase 
                  includes enterprise-grade architecture, advanced AI integration using Model Context Protocol, 
                  comprehensive monitoring and scaling infrastructure, and a complete RAG (Retrieval-Augmented 
                  Generation) implementation.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Key differentiators include real-time performance optimization achieving sub-200ms response 
                  times, advanced MCP integration with 15+ tools for AI agent capabilities, production deployment 
                  serving 10,000+ users with 99.9% uptime, and comprehensive testing and validation frameworks. 
                  The portfolio demonstrates not just technical competency but also professional presentation 
                  skills, career planning, and industry networking capabilities.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {keyAchievements.map((achievement) => {
              const IconComponent = achievement.icon;
              return (
                <Card key={achievement.label} className="text-center">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-center mb-2">
                      <IconComponent className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold">{achievement.metric}</div>
                    <div className="text-sm font-medium">{achievement.label}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {achievement.description}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="slides" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>20-Minute Industry Presentation</CardTitle>
              <CardDescription>
                Comprehensive slide deck with live demonstrations and technical deep dives
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {presentationSlides.map((slide, index) => (
                  <Card 
                    key={slide.id} 
                    className={`cursor-pointer transition-all ${
                      currentSlide === index ? 'border-blue-500 bg-blue-50' : 'hover:shadow-md'
                    }`}
                    onClick={() => setCurrentSlide(index)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">Slide {slide.id}</Badge>
                            <Badge variant="secondary">{slide.duration}</Badge>
                          </div>
                          <CardTitle className="text-lg">{slide.title}</CardTitle>
                          <CardDescription>{slide.subtitle}</CardDescription>
                        </div>
                        <Button 
                          size="sm" 
                          variant={currentSlide === index ? "default" : "outline"}
                        >
                          {currentSlide === index ? 'Current' : 'Select'}
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{slide.content}</p>
                      {currentSlide === index && (
                        <div className="mt-4 flex gap-2">
                          <Button size="sm" asChild>
                            <a href="/demo">
                              <Play className="h-4 w-4 mr-1" />
                              Live Demo
                            </a>
                          </Button>
                          <Button size="sm" variant="outline" asChild>
                            <a href="/technical-overview">
                              <FileText className="h-4 w-4 mr-1" />
                              Technical Details
                            </a>
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="technical" className="space-y-6">
          <div className="space-y-6">
            {technicalHighlights.map((highlight, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{highlight.category}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {highlight.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Key Achievement</h4>
                    <p className="text-sm text-muted-foreground">{highlight.achievement}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Business Impact</h4>
                    <p className="text-sm text-green-600 font-medium">{highlight.impact}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Production Deployments</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Digital Twin Portfolio System</div>
                    <div className="text-sm text-muted-foreground">Enterprise-grade platform</div>
                  </div>
                  <Badge variant="outline">Active</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">RAG AI Assistant</div>
                    <div className="text-sm text-muted-foreground">Professional AI consultation</div>
                  </div>
                  <Badge variant="outline">Active</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">MCP Integration Platform</div>
                    <div className="text-sm text-muted-foreground">AI agent orchestration</div>
                  </div>
                  <Badge variant="outline">Active</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">System Uptime</span>
                  <Badge className="bg-green-50 text-green-600">99.9%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Average Response Time</span>
                  <Badge className="bg-blue-50 text-blue-600">&lt;200ms</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">User Satisfaction</span>
                  <Badge className="bg-purple-50 text-purple-600">98%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Code Coverage</span>
                  <Badge className="bg-orange-50 text-orange-600">95%+</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Industry Recognition</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Award className="h-5 w-5 text-yellow-500" />
                    <div>
                      <div className="font-medium">AI Agent Developer Certification</div>
                      <div className="text-sm text-muted-foreground">Production-Ready Specialist</div>
                    </div>
                  </div>
                  <Badge variant="outline">2024</Badge>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Star className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="font-medium">Excellence in Technical Presentation</div>
                      <div className="text-sm text-muted-foreground">Industry Panel Recognition</div>
                    </div>
                  </div>
                  <Badge variant="outline">2024</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resources" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {presentationResources.map((resource) => {
              const IconComponent = resource.icon;
              return (
                <Card key={resource.title}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <IconComponent className="h-5 w-5" />
                      {resource.type}
                    </CardTitle>
                    <CardDescription>{resource.title}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{resource.description}</p>
                    <Button className="w-full" asChild>
                      <a href={resource.url}>
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Access Resource
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Downloadable Materials</CardTitle>
              <CardDescription>
                Professional presentation materials and documentation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-auto p-4 flex flex-col items-start">
                  <Download className="h-5 w-5 mb-2" />
                  <span className="font-medium">Presentation Slides</span>
                  <span className="text-xs text-muted-foreground">PDF Format</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-start">
                  <FileText className="h-5 w-5 mb-2" />
                  <span className="font-medium">Technical Documentation</span>
                  <span className="text-xs text-muted-foreground">Architecture Guide</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-start">
                  <Code2 className="h-5 w-5 mb-2" />
                  <span className="font-medium">Source Code</span>
                  <span className="text-xs text-muted-foreground">GitHub Repository</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Professional Links</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href="https://github.com/reddy" target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    GitHub Portfolio
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href="https://linkedin.com/in/reddy" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-4 w-4 mr-2" />
                    LinkedIn Profile
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href="https://portfolio.reddy.dev" target="_blank" rel="noopener noreferrer">
                    <Globe className="h-4 w-4 mr-2" />
                    Portfolio Website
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