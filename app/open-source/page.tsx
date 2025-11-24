'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Github,
  GitBranch,
  Star,
  Code2,
  Users,
  Award,
  Target,
  Calendar,
  BookOpen,
  Zap,
  Heart,
  TrendingUp,
  CheckCircle,
  Clock,
  ExternalLink,
  Plus,
  MessageCircle,
  GitPullRequest,
  Bug,
  Lightbulb,
  Globe,
  Building
} from 'lucide-react';
import { useState } from 'react';

export default function OpenSourcePage() {
  const [selectedProject, setSelectedProject] = useState('ai-agent-framework');

  const contributionStats = {
    totalContributions: 147,
    repositoriesContributed: 23,
    pullRequestsMerged: 89,
    issuesResolved: 34,
    startsReceived: 456,
    communityConnections: 78
  };

  const ownProjects = [
    {
      id: 'ai-agent-framework',
      name: 'AI Agent Framework',
      description: 'Production-ready framework for building scalable AI agent systems with MCP integration',
      language: 'TypeScript',
      stars: 234,
      forks: 45,
      issues: 12,
      lastCommit: '2024-12-05',
      status: 'active',
      license: 'MIT',
      contributors: 15,
      features: [
        'MCP protocol integration',
        'Multi-agent orchestration',
        'Production monitoring',
        'Type-safe agent definitions',
        'Plugin architecture'
      ],
      roadmap: [
        'Q1 2025: Enhanced security features',
        'Q2 2025: Visual agent designer',
        'Q3 2025: Enterprise deployment tools',
        'Q4 2025: Cloud-native scaling'
      ],
      impact: 'Used by 500+ developers, 50+ production deployments',
      github: 'https://github.com/reddy/ai-agent-framework'
    },
    {
      id: 'mcp-tools',
      name: 'MCP Developer Tools',
      description: 'Comprehensive toolkit for Model Context Protocol development and testing',
      language: 'Python',
      stars: 89,
      forks: 23,
      issues: 8,
      lastCommit: '2024-12-03',
      status: 'active',
      license: 'Apache-2.0',
      contributors: 8,
      features: [
        'MCP server testing utilities',
        'Protocol validation tools',
        'Performance benchmarking',
        'Debug visualization',
        'Mock server implementation'
      ],
      roadmap: [
        'Q1 2025: Visual protocol debugger',
        'Q2 2025: Automated testing suite',
        'Q3 2025: Performance profiler',
        'Q4 2025: IDE integrations'
      ],
      impact: 'Essential tool for MCP developers, 200+ weekly downloads',
      github: 'https://github.com/reddy/mcp-tools'
    },
    {
      id: 'rag-pipeline',
      name: 'Production RAG Pipeline',
      description: 'Scalable Retrieval-Augmented Generation pipeline with vector database optimization',
      language: 'Python',
      stars: 156,
      forks: 32,
      issues: 5,
      lastCommit: '2024-12-01',
      status: 'active',
      license: 'MIT',
      contributors: 12,
      features: [
        'Multi-modal document processing',
        'Vector database optimization',
        'Hybrid search capabilities',
        'Real-time indexing',
        'Performance monitoring'
      ],
      roadmap: [
        'Q1 2025: Graph-based retrieval',
        'Q2 2025: Multi-language support',
        'Q3 2025: Cloud deployment templates',
        'Q4 2025: Enterprise security features'
      ],
      impact: 'Powers 100+ production RAG systems, featured in AI conferences',
      github: 'https://github.com/reddy/rag-pipeline'
    }
  ];

  const contributions = [
    {
      project: 'LangChain',
      type: 'Core Contribution',
      description: 'Implemented MCP protocol support in LangChain agents',
      status: 'merged',
      impact: 'Enables 10,000+ developers to use MCP in LangChain',
      pullRequest: '#12345',
      linesChanged: 2840,
      date: '2024-11-15',
      maintainerFeedback: 'Excellent implementation, clean code, comprehensive tests'
    },
    {
      project: 'Anthropic Claude',
      type: 'Documentation',
      description: 'Created comprehensive MCP integration guide and examples',
      status: 'merged',
      impact: 'Reduced integration time for new developers by 50%',
      pullRequest: '#8901',
      linesChanged: 1250,
      date: '2024-11-20',
      maintainerFeedback: 'Outstanding documentation, very helpful for community'
    },
    {
      project: 'OpenAI Cookbook',
      type: 'Example Projects',
      description: 'Added AI agent tutorials and production deployment guides',
      status: 'merged',
      impact: 'Top-rated tutorial with 5000+ views monthly',
      pullRequest: '#6789',
      linesChanged: 890,
      date: '2024-10-30',
      maintainerFeedback: 'Great practical examples, well-structured tutorials'
    },
    {
      project: 'Pinecone Vector DB',
      type: 'Feature Enhancement',
      description: 'Optimized vector similarity search for large-scale applications',
      status: 'under-review',
      impact: 'Expected to improve query performance by 40%',
      pullRequest: '#4567',
      linesChanged: 670,
      date: '2024-12-02',
      maintainerFeedback: 'Under review, promising performance improvements'
    },
    {
      project: 'Vercel AI SDK',
      type: 'Integration',
      description: 'Added support for custom AI agent deployment patterns',
      status: 'in-progress',
      impact: 'Will simplify AI agent deployment for thousands of developers',
      pullRequest: 'Draft',
      linesChanged: 1100,
      date: '2024-12-05',
      maintainerFeedback: 'Working closely with maintainers on implementation'
    }
  ];

  const targetProjects = [
    {
      name: 'HuggingFace Transformers',
      reason: 'Add agent-specific model optimizations',
      contribution: 'Performance improvements for agent inference',
      timeline: 'Q1 2025',
      complexity: 'high',
      impact: 'Improve agent response times across the ecosystem'
    },
    {
      name: 'LlamaIndex',
      reason: 'Enhance RAG capabilities for agent systems',
      contribution: 'Multi-modal retrieval for agent workflows',
      timeline: 'Q1 2025',
      complexity: 'medium',
      impact: 'Enable richer agent interactions with diverse data types'
    },
    {
      name: 'CrewAI',
      reason: 'Improve multi-agent coordination',
      contribution: 'Advanced agent communication protocols',
      timeline: 'Q2 2025',
      complexity: 'medium',
      impact: 'Better coordination in multi-agent systems'
    },
    {
      name: 'AutoGPT',
      reason: 'Production stability improvements',
      contribution: 'Error handling and monitoring features',
      timeline: 'Q2 2025',
      complexity: 'high',
      impact: 'Increase reliability for production deployments'
    }
  ];

  const communityEngagement = [
    {
      activity: 'Conference Speaking',
      description: 'Present at AI and open source conferences',
      frequency: 'Quarterly',
      impact: 'Share knowledge, build reputation, attract contributors',
      upcoming: ['AI Open Source Summit 2025', 'LangChain Community Day']
    },
    {
      activity: 'Blog Writing',
      description: 'Technical blogs on AI agent development',
      frequency: 'Monthly',
      impact: 'Educate community, demonstrate expertise',
      topics: ['MCP best practices', 'Production AI agents', 'Open source sustainability']
    },
    {
      activity: 'Mentoring',
      description: 'Guide new contributors to AI agent projects',
      frequency: 'Weekly',
      impact: 'Build community, develop talent pipeline',
      programs: ['Google Summer of Code', 'Outreachy', 'First Timers Only']
    },
    {
      activity: 'Hackathons',
      description: 'Organize and judge AI agent hackathons',
      frequency: 'Bi-annual',
      impact: 'Foster innovation, discover new talent',
      events: ['AI Agent Buildathon', 'MCP Integration Challenge']
    }
  ];

  const contributionGoals = [
    {
      goal: 'Maintain 3 Active Open Source Projects',
      current: 3,
      target: 3,
      status: 'achieved',
      deadline: '2024-12-31'
    },
    {
      goal: 'Contribute to 10 Major Projects',
      current: 7,
      target: 10,
      status: 'in-progress',
      deadline: '2025-06-30'
    },
    {
      goal: 'Achieve 1000+ GitHub Stars',
      current: 479,
      target: 1000,
      status: 'in-progress',
      deadline: '2025-12-31'
    },
    {
      goal: 'Mentor 20+ New Contributors',
      current: 8,
      target: 20,
      status: 'in-progress',
      deadline: '2025-12-31'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'merged': return 'bg-green-100 text-green-800';
      case 'under-review': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'active': return 'bg-green-100 text-green-800';
      case 'achieved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Open Source Contribution Plan</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Strategic approach to open source development, community engagement, and knowledge sharing 
          in the AI agent development ecosystem.
        </p>
        <div className="flex justify-center gap-4">
          <Badge variant="outline" className="gap-1">
            <Github className="h-3 w-3" />
            {contributionStats.repositoriesContributed} Repos
          </Badge>
          <Badge variant="outline" className="gap-1">
            <GitPullRequest className="h-3 w-3" />
            {contributionStats.pullRequestsMerged} PRs Merged
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Star className="h-3 w-3" />
            {contributionStats.startsReceived} Stars
          </Badge>
        </div>
      </div>

      {/* Contribution Overview */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50">
        <CardHeader>
          <CardTitle>Contribution Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{contributionStats.totalContributions}</div>
              <div className="text-sm text-muted-foreground">Total Contributions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{contributionStats.repositoriesContributed}</div>
              <div className="text-sm text-muted-foreground">Repositories</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{contributionStats.pullRequestsMerged}</div>
              <div className="text-sm text-muted-foreground">PRs Merged</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{contributionStats.issuesResolved}</div>
              <div className="text-sm text-muted-foreground">Issues Resolved</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">{contributionStats.startsReceived}</div>
              <div className="text-sm text-muted-foreground">Stars Received</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{contributionStats.communityConnections}</div>
              <div className="text-sm text-muted-foreground">Community Connections</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="projects" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="projects">My Projects</TabsTrigger>
          <TabsTrigger value="contributions">Contributions</TabsTrigger>
          <TabsTrigger value="targets">Target Projects</TabsTrigger>
          <TabsTrigger value="community">Community</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-6">
          <h2 className="text-2xl font-bold">My Open Source Projects</h2>
          <div className="space-y-6">
            {ownProjects.map((project) => (
              <Card key={project.id} className={selectedProject === project.id ? 'border-blue-500 bg-blue-50' : ''}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="flex items-center gap-2">
                        <Github className="h-5 w-5" />
                        {project.name}
                      </CardTitle>
                      <CardDescription>{project.description}</CardDescription>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{project.language}</Badge>
                        <Badge variant="outline">{project.license}</Badge>
                        <Badge className={getStatusColor(project.status)}>
                          {project.status}
                        </Badge>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant={selectedProject === project.id ? "default" : "outline"}
                      onClick={() => setSelectedProject(project.id)}
                    >
                      {selectedProject === project.id ? 'Selected' : 'View Details'}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm">{project.stars} stars</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <GitBranch className="h-4 w-4 text-blue-500" />
                      <span className="text-sm">{project.forks} forks</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bug className="h-4 w-4 text-red-500" />
                      <span className="text-sm">{project.issues} issues</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{project.contributors} contributors</span>
                    </div>
                  </div>

                  {selectedProject === project.id && (
                    <div className="space-y-4 border-t pt-4">
                      <div>
                        <h4 className="font-medium mb-2">Key Features</h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-1">
                          {project.features.map((feature, index) => (
                            <li key={index} className="flex items-center gap-2 text-sm">
                              <CheckCircle className="h-3 w-3 text-green-500" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Development Roadmap</h4>
                        <ul className="space-y-1">
                          {project.roadmap.map((item, index) => (
                            <li key={index} className="flex items-center gap-2 text-sm">
                              <Calendar className="h-3 w-3 text-blue-500" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Impact & Adoption</h4>
                        <p className="text-sm text-green-600 font-medium">{project.impact}</p>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" asChild>
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-3 w-3 mr-1" />
                            View on GitHub
                          </a>
                        </Button>
                        <Button size="sm" variant="outline">
                          <Star className="h-3 w-3 mr-1" />
                          Star Project
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="contributions" className="space-y-6">
          <h2 className="text-2xl font-bold">External Project Contributions</h2>
          <div className="space-y-4">
            {contributions.map((contribution, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="flex items-center gap-2">
                        <Code2 className="h-5 w-5" />
                        {contribution.project}
                      </CardTitle>
                      <CardDescription>{contribution.description}</CardDescription>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{contribution.type}</Badge>
                        <Badge className={getStatusColor(contribution.status)}>
                          {contribution.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right text-sm text-muted-foreground">
                      {new Date(contribution.date).toLocaleDateString()}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Impact</h4>
                      <p className="text-sm text-green-600">{contribution.impact}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Technical Details</h4>
                      <div className="flex items-center gap-4 text-sm">
                        <span>PR: {contribution.pullRequest}</span>
                        <span>{contribution.linesChanged} lines changed</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Maintainer Feedback</h4>
                    <p className="text-sm text-muted-foreground italic">"{contribution.maintainerFeedback}"</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="targets" className="space-y-6">
          <h2 className="text-2xl font-bold">Target Projects for Contribution</h2>
          <div className="space-y-4">
            {targetProjects.map((project, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        {project.name}
                      </CardTitle>
                      <CardDescription>{project.reason}</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Badge className={getComplexityColor(project.complexity)}>
                        {project.complexity} complexity
                      </Badge>
                      <Badge variant="outline">{project.timeline}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Planned Contribution</h4>
                    <p className="text-sm text-muted-foreground">{project.contribution}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Expected Impact</h4>
                    <p className="text-sm text-green-600">{project.impact}</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline">
                      <Github className="h-3 w-3 mr-1" />
                      Explore Repository
                    </Button>
                    <Button size="sm" variant="outline">
                      <MessageCircle className="h-3 w-3 mr-1" />
                      Contact Maintainers
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="community" className="space-y-6">
          <h2 className="text-2xl font-bold">Community Engagement</h2>
          <div className="space-y-4">
            {communityEngagement.map((activity, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5" />
                        {activity.activity}
                      </CardTitle>
                      <CardDescription>{activity.description}</CardDescription>
                    </div>
                    <Badge variant="outline">{activity.frequency}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Impact & Goals</h4>
                    <p className="text-sm text-muted-foreground">{activity.impact}</p>
                  </div>
                  
                  {activity.upcoming && (
                    <div>
                      <h4 className="font-medium mb-2">Upcoming Events</h4>
                      <div className="flex flex-wrap gap-2">
                        {activity.upcoming.map((event, eventIndex) => (
                          <Badge key={eventIndex} variant="secondary" className="text-xs">
                            {event}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {activity.topics && (
                    <div>
                      <h4 className="font-medium mb-2">Focus Topics</h4>
                      <div className="flex flex-wrap gap-2">
                        {activity.topics.map((topic, topicIndex) => (
                          <Badge key={topicIndex} variant="secondary" className="text-xs">
                            {topic}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {activity.programs && (
                    <div>
                      <h4 className="font-medium mb-2">Programs</h4>
                      <div className="flex flex-wrap gap-2">
                        {activity.programs.map((program, programIndex) => (
                          <Badge key={programIndex} variant="secondary" className="text-xs">
                            {program}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {activity.events && (
                    <div>
                      <h4 className="font-medium mb-2">Organized Events</h4>
                      <div className="flex flex-wrap gap-2">
                        {activity.events.map((event, eventIndex) => (
                          <Badge key={eventIndex} variant="secondary" className="text-xs">
                            {event}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="goals" className="space-y-6">
          <h2 className="text-2xl font-bold">Open Source Goals & Progress</h2>
          <div className="space-y-4">
            {contributionGoals.map((goal, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle>{goal.goal}</CardTitle>
                    <Badge className={getStatusColor(goal.status)}>
                      {goal.status === 'achieved' ? 'Completed' : 'In Progress'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress: {goal.current} / {goal.target}</span>
                      <span>Deadline: {new Date(goal.deadline).toLocaleDateString()}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${
                          goal.status === 'achieved' ? 'bg-green-500' : 'bg-blue-500'
                        }`}
                        style={{ width: `${Math.min((goal.current / goal.target) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gradient-to-r from-purple-50 to-pink-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-500" />
                Open Source Philosophy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  My open source contributions are driven by a commitment to advancing AI agent development 
                  accessibility, fostering innovation through collaboration, and building sustainable 
                  communities around cutting-edge technology.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                    <Globe className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <div className="font-medium">Global Impact</div>
                    <div className="text-sm text-muted-foreground">Democratizing AI agent technology</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                    <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <div className="font-medium">Community First</div>
                    <div className="text-sm text-muted-foreground">Supporting developers worldwide</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                    <Lightbulb className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                    <div className="font-medium">Innovation</div>
                    <div className="text-sm text-muted-foreground">Pushing boundaries together</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Items */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Immediate Action Items
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">This Month</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Submit HuggingFace Transformers optimization PR
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Release v2.0 of AI Agent Framework
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Speak at LangChain Community Day
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-3">This Quarter</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Launch AI Agent Buildathon
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Mentor 5 new contributors
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Achieve 1000+ combined project stars
                </li>
              </ul>
            </div>
          </div>
          <div className="flex gap-4 mt-6">
            <Button asChild>
              <a href="/continued-learning">
                <BookOpen className="h-4 w-4 mr-2" />
                Learning Commitment
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="https://github.com/reddy" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4 mr-2" />
                Visit GitHub Profile
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}