'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Target,
  Calendar,
  TrendingUp,
  Award,
  BookOpen,
  Users,
  Briefcase,
  Star,
  Rocket,
  Brain,
  Code2,
  Globe,
  Building,
  Trophy,
  CheckCircle,
  Clock,
  ArrowRight,
  ExternalLink,
  MapPin,
  DollarSign,
  Network,
  Zap,
  Shield,
  Database
} from 'lucide-react';

export default function CareerPlanPage() {
  const careerVision = {
    shortTerm: "Establish myself as a recognized AI Agent Developer specialist with proven production deployments and industry connections",
    longTerm: "Become a technical leader and architect in AI agent systems, driving innovation and mentoring the next generation of developers",
    mission: "To bridge the gap between advanced AI capabilities and practical business applications through elegant, scalable solutions"
  };

  const sixMonthGoals = [
    {
      id: 1,
      category: 'Technical Skills',
      goal: 'Advanced AI Agent Architecture',
      description: 'Master complex multi-agent systems, advanced prompting techniques, and enterprise integration patterns',
      milestones: [
        'Complete advanced LangChain certification',
        'Build and deploy 3 production multi-agent systems',
        'Contribute to open-source AI agent frameworks',
        'Publish technical blog series on AI agent patterns'
      ],
      priority: 'high',
      progress: 25,
      targetDate: 'June 2025'
    },
    {
      id: 2,
      category: 'Professional Network',
      goal: 'Industry Recognition & Connections',
      description: 'Build strong professional network and establish thought leadership in AI agent development',
      milestones: [
        'Speak at 2 major AI/tech conferences',
        'Connect with 50+ industry professionals',
        'Secure 3 industry mentors',
        'Join AI agent development working groups'
      ],
      priority: 'high',
      progress: 15,
      targetDate: 'June 2025'
    },
    {
      id: 3,
      category: 'Career Advancement',
      goal: 'Senior AI Developer Position',
      description: 'Secure senior-level position with increased responsibility and technical leadership opportunities',
      milestones: [
        'Complete salary negotiation preparation',
        'Target companies with AI agent focus',
        'Prepare for senior-level technical interviews',
        'Achieve 15-20% salary increase'
      ],
      priority: 'medium',
      progress: 30,
      targetDate: 'May 2025'
    },
    {
      id: 4,
      category: 'Project Portfolio',
      goal: 'Comprehensive AI Agent Showcase',
      description: 'Build portfolio demonstrating expertise across different AI agent use cases and industries',
      milestones: [
        'Complete healthcare AI agent project',
        'Develop financial services automation',
        'Build educational AI tutor system',
        'Create developer tools AI assistant'
      ],
      priority: 'medium',
      progress: 20,
      targetDate: 'June 2025'
    }
  ];

  const oneYearGoals = [
    {
      id: 1,
      category: 'Leadership',
      goal: 'Technical Team Leadership',
      description: 'Lead AI agent development teams and drive technical strategy for enterprise implementations',
      milestones: [
        'Manage team of 5+ AI developers',
        'Define technical architecture standards',
        'Establish AI agent development practices',
        'Mentor junior developers successfully'
      ],
      priority: 'high',
      progress: 5,
      targetDate: 'December 2025'
    },
    {
      id: 2,
      category: 'Innovation',
      goal: 'AI Agent Framework Creation',
      description: 'Develop and open-source proprietary AI agent framework with industry adoption',
      milestones: [
        'Complete framework MVP development',
        'Achieve 1000+ GitHub stars',
        'Secure 10+ enterprise adoptions',
        'Present at major tech conferences'
      ],
      priority: 'high',
      progress: 10,
      targetDate: 'November 2025'
    },
    {
      id: 3,
      category: 'Business Impact',
      goal: 'Revenue-Generating AI Solutions',
      description: 'Drive significant business value through AI agent implementations and consulting',
      milestones: [
        'Deliver $2M+ in business value',
        'Launch AI consulting practice',
        'Secure 5+ major client contracts',
        'Establish recurring revenue streams'
      ],
      priority: 'medium',
      progress: 0,
      targetDate: 'December 2025'
    },
    {
      id: 4,
      category: 'Thought Leadership',
      goal: 'Industry Recognition & Authority',
      description: 'Become recognized authority on AI agent development with speaking and writing opportunities',
      milestones: [
        'Publish book on AI agent development',
        'Deliver keynote at major conference',
        'Achieve 10,000+ professional followers',
        'Guest on industry podcasts'
      ],
      priority: 'low',
      progress: 5,
      targetDate: 'December 2025'
    }
  ];

  const skillDevelopmentPlan = [
    {
      skill: 'Advanced AI/ML',
      current: 85,
      target: 95,
      timeframe: '6 months',
      resources: ['Advanced LangChain course', 'AI research papers', 'Industry workshops'],
      investment: '$2,000'
    },
    {
      skill: 'Cloud Architecture',
      current: 75,
      target: 90,
      timeframe: '4 months',
      resources: ['AWS Solutions Architect Pro', 'GCP Professional Cloud Architect'],
      investment: '$1,500'
    },
    {
      skill: 'Leadership & Management',
      current: 60,
      target: 85,
      timeframe: '8 months',
      resources: ['Leadership courses', 'Executive coaching', 'Management books'],
      investment: '$3,000'
    },
    {
      skill: 'Business Strategy',
      current: 50,
      target: 75,
      timeframe: '6 months',
      resources: ['MBA-level strategy courses', 'Business case studies', 'Mentorship'],
      investment: '$2,500'
    }
  ];

  const targetCompanies = [
    {
      name: 'OpenAI',
      role: 'Senior AI Engineer',
      focus: 'Agent platform development',
      priority: 'high',
      timeline: '3-6 months',
      requirements: ['Advanced AI/ML skills', 'Production experience', 'Research background']
    },
    {
      name: 'Anthropic',
      role: 'AI Safety Engineer',
      focus: 'Safe AI agent systems',
      priority: 'high',
      timeline: '6-9 months',
      requirements: ['AI safety knowledge', 'Technical leadership', 'Research publications']
    },
    {
      name: 'Microsoft',
      role: 'Principal AI Architect',
      focus: 'Enterprise AI solutions',
      priority: 'medium',
      timeline: '6-12 months',
      requirements: ['Enterprise experience', 'Cloud architecture', 'Team leadership']
    },
    {
      name: 'Google DeepMind',
      role: 'Research Engineer',
      focus: 'AI agent research',
      priority: 'medium',
      timeline: '9-12 months',
      requirements: ['PhD or equivalent', 'Research publications', 'Novel contributions']
    }
  ];

  const financialGoals = {
    currentSalary: 120000,
    sixMonthTarget: 140000,
    oneYearTarget: 180000,
    equityGoals: 'Secure equity in AI startup or join pre-IPO company',
    consultingRevenue: 'Generate $50K+ annual consulting income',
    investmentPlan: 'Invest 20% income in AI/tech stocks and education'
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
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
        <h1 className="text-4xl font-bold">Career Development Roadmap</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Strategic career development plan for AI Agent Developer specialization with clear 
          6-month and 1-year goals, skill development targets, and professional growth milestones.
        </p>
        <div className="flex justify-center gap-4">
          <Badge variant="outline" className="gap-1">
            <Target className="h-3 w-3" />
            Strategic Planning
          </Badge>
          <Badge variant="outline" className="gap-1">
            <TrendingUp className="h-3 w-3" />
            Growth Focused
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Rocket className="h-3 w-3" />
            Action Oriented
          </Badge>
        </div>
      </div>

      {/* Career Vision */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-6 w-6" />
            Career Vision & Mission
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium mb-2">6-Month Vision</h4>
            <p className="text-muted-foreground">{careerVision.shortTerm}</p>
          </div>
          <div>
            <h4 className="font-medium mb-2">Long-Term Vision</h4>
            <p className="text-muted-foreground">{careerVision.longTerm}</p>
          </div>
          <div>
            <h4 className="font-medium mb-2">Professional Mission</h4>
            <p className="text-muted-foreground font-medium">{careerVision.mission}</p>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="6months" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="6months">6-Month Plan</TabsTrigger>
          <TabsTrigger value="1year">1-Year Goals</TabsTrigger>
          <TabsTrigger value="skills">Skill Development</TabsTrigger>
          <TabsTrigger value="targets">Target Companies</TabsTrigger>
          <TabsTrigger value="financial">Financial Goals</TabsTrigger>
        </TabsList>

        <TabsContent value="6months" className="space-y-6">
          <h2 className="text-2xl font-bold">6-Month Strategic Goals</h2>
          <div className="space-y-6">
            {sixMonthGoals.map((goal) => (
              <Card key={goal.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge className={getPriorityColor(goal.priority)}>
                          {goal.priority} priority
                        </Badge>
                        <Badge variant="outline">{goal.category}</Badge>
                      </div>
                      <CardTitle>{goal.goal}</CardTitle>
                      <CardDescription>{goal.description}</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">Target: {goal.targetDate}</div>
                      <div className="text-sm font-medium">{goal.progress}% Complete</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Progress value={goal.progress} className="h-2" />
                  <div>
                    <h4 className="font-medium mb-2">Key Milestones</h4>
                    <ul className="space-y-2">
                      {goal.milestones.map((milestone, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <CheckCircle className={`h-4 w-4 mt-0.5 ${index < goal.progress / 25 ? 'text-green-500' : 'text-gray-300'}`} />
                          {milestone}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="1year" className="space-y-6">
          <h2 className="text-2xl font-bold">1-Year Strategic Objectives</h2>
          <div className="space-y-6">
            {oneYearGoals.map((goal) => (
              <Card key={goal.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge className={getPriorityColor(goal.priority)}>
                          {goal.priority} priority
                        </Badge>
                        <Badge variant="outline">{goal.category}</Badge>
                      </div>
                      <CardTitle>{goal.goal}</CardTitle>
                      <CardDescription>{goal.description}</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">Target: {goal.targetDate}</div>
                      <div className="text-sm font-medium">{goal.progress}% Complete</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Progress value={goal.progress} className="h-2" />
                  <div>
                    <h4 className="font-medium mb-2">Success Milestones</h4>
                    <ul className="space-y-2">
                      {goal.milestones.map((milestone, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <Clock className="h-4 w-4 mt-0.5 text-blue-500" />
                          {milestone}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="skills" className="space-y-6">
          <h2 className="text-2xl font-bold">Skill Development Plan</h2>
          <div className="space-y-6">
            {skillDevelopmentPlan.map((skill, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle>{skill.skill}</CardTitle>
                    <Badge variant="outline">{skill.timeframe}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Current Level</span>
                      <span>Target Level</span>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <Progress value={skill.current} className="h-2" />
                        <div className="text-sm text-muted-foreground mt-1">{skill.current}%</div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground mt-1" />
                      <div className="flex-1">
                        <Progress value={skill.target} className="h-2" />
                        <div className="text-sm text-muted-foreground mt-1">{skill.target}%</div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Learning Resources</h4>
                    <ul className="space-y-1">
                      {skill.resources.map((resource, resourceIndex) => (
                        <li key={resourceIndex} className="flex items-center gap-2 text-sm">
                          <BookOpen className="h-3 w-3 text-blue-500" />
                          {resource}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Investment Required:</span>
                    <Badge variant="secondary">{skill.investment}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Total Learning Investment</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">$9,000</div>
                  <div className="text-sm text-muted-foreground">Total Investment</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">8 months</div>
                  <div className="text-sm text-muted-foreground">Development Timeline</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">20%</div>
                  <div className="text-sm text-muted-foreground">Skills Improvement</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="targets" className="space-y-6">
          <h2 className="text-2xl font-bold">Target Companies & Positions</h2>
          <div className="space-y-6">
            {targetCompanies.map((company, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="flex items-center gap-2">
                        <Building className="h-5 w-5" />
                        {company.name}
                      </CardTitle>
                      <CardDescription>{company.role}</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Badge className={getPriorityColor(company.priority)}>
                        {company.priority}
                      </Badge>
                      <Badge variant="outline">{company.timeline}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Focus Area</h4>
                    <p className="text-sm text-muted-foreground">{company.focus}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Key Requirements</h4>
                    <ul className="space-y-1">
                      {company.requirements.map((req, reqIndex) => (
                        <li key={reqIndex} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-3 w-3 text-green-500" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Application Strategy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <div className="font-medium">Network Building</div>
                    <div className="text-sm text-muted-foreground">Connect with employees</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <Code2 className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <div className="font-medium">Technical Preparation</div>
                    <div className="text-sm text-muted-foreground">Practice coding challenges</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <Star className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                    <div className="font-medium">Portfolio Optimization</div>
                    <div className="text-sm text-muted-foreground">Tailor project showcase</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-6">
          <h2 className="text-2xl font-bold">Financial Career Goals</h2>
          
          <Card>
            <CardHeader>
              <CardTitle>Salary Progression Target</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <DollarSign className="h-8 w-8 text-gray-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold">$120K</div>
                    <div className="text-sm text-muted-foreground">Current Salary</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold">$140K</div>
                    <div className="text-sm text-muted-foreground">6-Month Target</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <Trophy className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold">$180K</div>
                    <div className="text-sm text-muted-foreground">1-Year Target</div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span>6-Month Progress</span>
                      <span>17% increase</span>
                    </div>
                    <Progress value={17} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span>1-Year Progress</span>
                      <span>50% increase</span>
                    </div>
                    <Progress value={50} className="h-2" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Additional Income Streams</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">AI Consulting</div>
                    <div className="text-sm text-muted-foreground">Freelance projects</div>
                  </div>
                  <Badge variant="outline">$50K/year</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Technical Writing</div>
                    <div className="text-sm text-muted-foreground">Blog & courses</div>
                  </div>
                  <Badge variant="outline">$15K/year</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Speaking & Training</div>
                    <div className="text-sm text-muted-foreground">Conference talks</div>
                  </div>
                  <Badge variant="outline">$10K/year</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Investment Strategy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Education Investment</div>
                    <div className="text-sm text-muted-foreground">Courses & certifications</div>
                  </div>
                  <Badge variant="outline">20% income</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Tech Stock Portfolio</div>
                    <div className="text-sm text-muted-foreground">AI/ML companies</div>
                  </div>
                  <Badge variant="outline">15% income</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Emergency Fund</div>
                    <div className="text-sm text-muted-foreground">6 months expenses</div>
                  </div>
                  <Badge variant="outline">Target: $30K</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Financial Milestones</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="font-medium">Salary Negotiation Success</div>
                      <div className="text-sm text-muted-foreground">Achieve $140K by Q2 2025</div>
                    </div>
                  </div>
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Briefcase className="h-5 w-5 text-purple-500" />
                    <div>
                      <div className="font-medium">Consulting Business Launch</div>
                      <div className="text-sm text-muted-foreground">Generate first $10K revenue</div>
                    </div>
                  </div>
                  <Clock className="h-5 w-5 text-yellow-500" />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Trophy className="h-5 w-5 text-gold-500" />
                    <div>
                      <div className="font-medium">Senior Position Secured</div>
                      <div className="text-sm text-muted-foreground">$180K+ total compensation</div>
                    </div>
                  </div>
                  <Clock className="h-5 w-5 text-yellow-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Steps */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Rocket className="h-5 w-5" />
            Immediate Action Steps
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-2">This Month</h4>
              <ul className="space-y-1 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-500" />
                  Complete industry presentation portfolio
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Connect with 10 industry professionals
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Start advanced LangChain certification
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Next 3 Months</h4>
              <ul className="space-y-1 text-sm">
                <li className="flex items-center gap-2">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Submit applications to target companies
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Launch first AI consulting project
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Publish technical blog series
                </li>
              </ul>
            </div>
          </div>
          <div className="flex gap-4 mt-6">
            <Button asChild>
              <a href="/network">
                <Users className="h-4 w-4 mr-2" />
                View Professional Network
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="/continued-learning">
                <BookOpen className="h-4 w-4 mr-2" />
                Learning Commitment
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}