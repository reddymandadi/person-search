'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  BookOpen,
  GraduationCap,
  Target,
  Calendar,
  TrendingUp,
  Award,
  Users,
  Globe,
  Brain,
  Zap,
  Heart,
  Clock,
  CheckCircle,
  Star,
  Lightbulb,
  Code,
  Database,
  Shield,
  Rocket,
  Building,
  PenTool,
  FileText,
  Download,
  Mail
} from 'lucide-react';
import { useState } from 'react';

export default function ContinuedLearningPage() {
  const [signatureName, setSignatureName] = useState('');
  const [signatureDate, setSignatureDate] = useState(new Date().toISOString().split('T')[0]);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [personalCommitment, setPersonalCommitment] = useState('');

  const learningPillars = [
    {
      title: 'Technical Mastery',
      description: 'Continuous advancement in AI agent development technologies',
      icon: Code,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      commitment: 'Dedicate 10+ hours weekly to hands-on technical learning',
      areas: [
        'Advanced MCP protocol implementations',
        'Multi-agent system orchestration',
        'Production monitoring and observability',
        'AI safety and alignment techniques',
        'Distributed system architecture'
      ]
    },
    {
      title: 'Industry Knowledge',
      description: 'Stay current with AI landscape and emerging technologies',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      commitment: 'Read 2+ research papers and 5+ industry articles weekly',
      areas: [
        'LLM advancement and new model releases',
        'AI agent deployment patterns',
        'Industry adoption case studies',
        'Regulatory and ethical frameworks',
        'Market trends and investment patterns'
      ]
    },
    {
      title: 'Community Engagement',
      description: 'Active participation in AI development communities',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      commitment: 'Contribute to community knowledge and mentor others monthly',
      areas: [
        'Open source project contributions',
        'Conference presentations and workshops',
        'Technical blog writing and documentation',
        'Mentoring new developers',
        'Community event organization'
      ]
    },
    {
      title: 'Practical Application',
      description: 'Real-world implementation and problem-solving',
      icon: Rocket,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      commitment: 'Build and deploy one production project quarterly',
      areas: [
        'Client project implementations',
        'Personal innovation projects',
        'Open source tool development',
        'Production system optimization',
        'Business impact measurement'
      ]
    }
  ];

  const quarterlyGoals = [
    {
      quarter: 'Q1 2025',
      focus: 'Advanced Agent Architecture',
      goals: [
        'Complete advanced multi-agent systems course',
        'Implement enterprise-grade agent orchestration',
        'Publish comprehensive MCP integration guide',
        'Speak at 2 major AI conferences'
      ],
      metrics: [
        'Deploy 3 production agent systems',
        'Achieve 95%+ uptime across all deployments',
        'Mentor 5+ new AI developers',
        'Contribute to 5+ open source projects'
      ],
      status: 'planned'
    },
    {
      quarter: 'Q2 2025',
      focus: 'AI Safety & Ethics',
      goals: [
        'Complete AI safety certification program',
        'Develop agent monitoring and governance framework',
        'Launch AI ethics workshop series',
        'Establish industry advisory role'
      ],
      metrics: [
        'Implement safety protocols in 100% of projects',
        'Train 50+ developers on AI safety practices',
        'Publish 3+ safety-focused research papers',
        'Achieve industry recognition for ethical AI work'
      ],
      status: 'planned'
    },
    {
      quarter: 'Q3 2025',
      focus: 'Global Impact & Scale',
      goals: [
        'Launch international AI developer program',
        'Establish partnerships with educational institutions',
        'Create accessible AI agent learning platform',
        'Develop emerging market initiatives'
      ],
      metrics: [
        'Reach 1000+ international developers',
        'Partner with 10+ universities',
        'Deploy platform serving 10,000+ users',
        'Launch programs in 3+ new countries'
      ],
      status: 'planned'
    },
    {
      quarter: 'Q4 2025',
      focus: 'Innovation & Leadership',
      goals: [
        'Pioneer next-generation agent capabilities',
        'Establish AI research lab',
        'Lead industry standards development',
        'Launch AI agent entrepreneurship program'
      ],
      metrics: [
        'Publish breakthrough research findings',
        'Secure research funding and partnerships',
        'Influence 3+ industry standards',
        'Support 20+ new AI agent startups'
      ],
      status: 'planned'
    }
  ];

  const learningResources = [
    {
      category: 'Technical Courses',
      resources: [
        'Advanced Multi-Agent Systems (MIT)',
        'Production AI Systems (Stanford)',
        'AI Safety Fundamentals (Berkeley)',
        'Distributed Systems Architecture (Google)'
      ]
    },
    {
      category: 'Industry Publications',
      resources: [
        'Nature AI Research',
        'AI Magazine (AAAI)',
        'IEEE AI Transactions',
        'Anthropic Research Papers'
      ]
    },
    {
      category: 'Professional Communities',
      resources: [
        'AI Agent Developers Network',
        'MCP Protocol Community',
        'OpenAI Developer Community',
        'Stanford AI Lab Alumni'
      ]
    },
    {
      category: 'Certification Programs',
      resources: [
        'AI Safety Institute Certification',
        'Google Cloud AI/ML Professional',
        'AWS AI/ML Specialty',
        'Azure AI Engineer Associate'
      ]
    }
  ];

  const commitmentMetrics = [
    {
      metric: 'Learning Hours per Week',
      target: 15,
      current: 12,
      unit: 'hours'
    },
    {
      metric: 'Conference Presentations',
      target: 8,
      current: 3,
      unit: 'talks'
    },
    {
      metric: 'Open Source Contributions',
      target: 100,
      current: 78,
      unit: 'commits'
    },
    {
      metric: 'Community Members Mentored',
      target: 50,
      current: 23,
      unit: 'people'
    },
    {
      metric: 'Technical Articles Published',
      target: 24,
      current: 9,
      unit: 'articles'
    },
    {
      metric: 'Production Projects Deployed',
      target: 12,
      current: 7,
      unit: 'projects'
    }
  ];

  const accountability = {
    publicCommitments: [
      'Monthly progress blog posts on LinkedIn and personal blog',
      'Quarterly community presentations on learning outcomes',
      'Annual comprehensive review and goal adjustment',
      'Open source contribution tracking on GitHub'
    ],
    mentorshipNetwork: [
      'Dr. Sarah Chen - Stanford AI Lab (Technical Mentor)',
      'Marcus Rodriguez - OpenAI (Industry Mentor)',
      'Prof. James Liu - MIT (Research Mentor)',
      'Angela Thompson - Google DeepMind (Career Mentor)'
    ],
    communityInvolvement: [
      'AI Agent Developers Slack - Daily participation',
      'Local AI Meetup - Monthly presentations',
      'Online AI Safety Forum - Weekly discussions',
      'University Guest Lectures - Semester teaching'
    ]
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Continued Learning Commitment</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          A formal commitment to lifelong learning and professional development in AI agent development, 
          ensuring continued growth and contribution to the field.
        </p>
        <div className="flex justify-center gap-4">
          <Badge variant="outline" className="gap-1">
            <BookOpen className="h-3 w-3" />
            15 hrs/week learning
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Target className="h-3 w-3" />
            Annual Goals
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Users className="h-3 w-3" />
            Community Impact
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="commitment" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="commitment">Commitment</TabsTrigger>
          <TabsTrigger value="pillars">Learning Pillars</TabsTrigger>
          <TabsTrigger value="goals">Quarterly Goals</TabsTrigger>
          <TabsTrigger value="accountability">Accountability</TabsTrigger>
          <TabsTrigger value="signature">Sign Commitment</TabsTrigger>
        </TabsList>

        <TabsContent value="commitment" className="space-y-6">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-500" />
                Personal Learning Philosophy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <blockquote className="text-lg italic text-muted-foreground border-l-4 border-blue-500 pl-6">
                "In the rapidly evolving field of AI agent development, continuous learning isn't just 
                beneficial—it's essential. I commit to being a perpetual student, sharing knowledge 
                generously, and contributing to the advancement of our field for the benefit of all."
              </blockquote>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <Brain className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="font-medium">Growth Mindset</div>
                  <div className="text-sm text-muted-foreground">Embrace challenges as learning opportunities</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <Globe className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <div className="font-medium">Global Impact</div>
                  <div className="text-sm text-muted-foreground">Share knowledge to benefit all developers</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <Lightbulb className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                  <div className="font-medium">Innovation Focus</div>
                  <div className="text-sm text-muted-foreground">Push boundaries of what's possible</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Learning Commitment Metrics</CardTitle>
                <CardDescription>Measurable goals for continuous improvement</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {commitmentMetrics.map((metric, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{metric.metric}</span>
                      <span>{metric.current} / {metric.target} {metric.unit}</span>
                    </div>
                    <Progress 
                      value={(metric.current / metric.target) * 100} 
                      className="h-2"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Annual Learning Investment</CardTitle>
                <CardDescription>Time and resource allocation for growth</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">780</div>
                    <div className="text-sm text-muted-foreground">Learning Hours/Year</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">$15,000</div>
                    <div className="text-sm text-muted-foreground">Education Budget</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">12</div>
                    <div className="text-sm text-muted-foreground">Conferences/Year</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">24</div>
                    <div className="text-sm text-muted-foreground">Articles/Year</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="pillars" className="space-y-6">
          <h2 className="text-2xl font-bold">Four Pillars of Continuous Learning</h2>
          <div className="space-y-6">
            {learningPillars.map((pillar, index) => (
              <Card key={index} className={pillar.bgColor}>
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <pillar.icon className={`h-8 w-8 ${pillar.color}`} />
                    <div className="space-y-1">
                      <CardTitle>{pillar.title}</CardTitle>
                      <CardDescription>{pillar.description}</CardDescription>
                      <div className="font-medium text-sm text-green-700">{pillar.commitment}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div>
                    <h4 className="font-medium mb-3">Key Focus Areas</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {pillar.areas.map((area, areaIndex) => (
                        <li key={areaIndex} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-3 w-3 text-green-500" />
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="goals" className="space-y-6">
          <h2 className="text-2xl font-bold">Quarterly Learning Goals</h2>
          <div className="space-y-6">
            {quarterlyGoals.map((quarter, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Calendar className="h-5 w-5" />
                        {quarter.quarter}
                      </CardTitle>
                      <CardDescription className="font-medium text-blue-600">
                        Focus: {quarter.focus}
                      </CardDescription>
                    </div>
                    <Badge variant="outline">{quarter.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-3">Learning Goals</h4>
                      <ul className="space-y-2">
                        {quarter.goals.map((goal, goalIndex) => (
                          <li key={goalIndex} className="flex items-center gap-2 text-sm">
                            <Target className="h-3 w-3 text-blue-500" />
                            {goal}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-3">Success Metrics</h4>
                      <ul className="space-y-2">
                        {quarter.metrics.map((metric, metricIndex) => (
                          <li key={metricIndex} className="flex items-center gap-2 text-sm">
                            <TrendingUp className="h-3 w-3 text-green-500" />
                            {metric}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="accountability" className="space-y-6">
          <h2 className="text-2xl font-bold">Accountability Framework</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Public Commitments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {accountability.publicCommitments.map((commitment, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      {commitment}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Mentorship Network
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {accountability.mentorshipNetwork.map((mentor, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <Star className="h-4 w-4 text-yellow-500 mt-0.5" />
                      {mentor}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Community Involvement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {accountability.communityInvolvement.map((involvement, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <Users className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">{involvement}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Learning Resources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {learningResources.map((category, index) => (
                  <div key={index}>
                    <h4 className="font-medium mb-3">{category.category}</h4>
                    <ul className="space-y-2">
                      {category.resources.map((resource, resourceIndex) => (
                        <li key={resourceIndex} className="flex items-center gap-2 text-sm">
                          <BookOpen className="h-3 w-3 text-blue-500" />
                          {resource}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="signature" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PenTool className="h-5 w-5" />
                Formal Learning Commitment
              </CardTitle>
              <CardDescription>
                Sign this commitment to formalize your dedication to continued learning and professional growth
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-muted p-6 rounded-lg space-y-4">
                <h3 className="text-lg font-semibold">Learning Commitment Statement</h3>
                <p className="text-sm leading-relaxed">
                  I, the undersigned, hereby commit to a path of continuous learning and professional development 
                  in AI agent development. I pledge to dedicate at least 15 hours per week to learning new 
                  technologies, contributing to the community, and advancing the field of AI agent development.
                </p>
                <p className="text-sm leading-relaxed">
                  I commit to maintaining the highest standards of ethical practice, sharing knowledge openly, 
                  mentoring others in the community, and using my skills to create positive impact. I will 
                  regularly assess my progress, adjust my goals, and remain accountable to this commitment.
                </p>
                <p className="text-sm leading-relaxed">
                  This commitment includes dedication to the four pillars of learning: Technical Mastery, 
                  Industry Knowledge, Community Engagement, and Practical Application. I will track my 
                  progress transparently and contribute meaningfully to the AI development community.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Personal Commitment (Optional)</label>
                  <Textarea
                    placeholder="Add your personal commitment statement or learning goals..."
                    value={personalCommitment}
                    onChange={(e) => setPersonalCommitment(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Full Name</label>
                    <Input
                      placeholder="Enter your full name"
                      value={signatureName}
                      onChange={(e) => setSignatureName(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Date</label>
                    <Input
                      type="date"
                      value={signatureDate}
                      onChange={(e) => setSignatureDate(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={agreedTerms}
                    onCheckedChange={(checked) => setAgreedTerms(checked as boolean)}
                  />
                  <label
                    htmlFor="terms"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    I agree to the terms of this learning commitment and pledge to uphold its principles
                  </label>
                </div>

                <div className="flex gap-4">
                  <Button 
                    className="flex-1"
                    disabled={!signatureName || !agreedTerms}
                  >
                    <PenTool className="h-4 w-4 mr-2" />
                    Sign Commitment
                  </Button>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                </div>
              </div>

              {signatureName && agreedTerms && (
                <Card className="bg-green-50 border-green-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-green-700">
                      <CheckCircle className="h-5 w-5" />
                      Commitment Signed
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm">
                        <strong>Name:</strong> {signatureName}
                      </p>
                      <p className="text-sm">
                        <strong>Date:</strong> {new Date(signatureDate).toLocaleDateString()}
                      </p>
                      <p className="text-sm">
                        <strong>Status:</strong> <span className="text-green-600 font-medium">Active Commitment</span>
                      </p>
                      {personalCommitment && (
                        <div>
                          <p className="text-sm font-medium">Personal Commitment:</p>
                          <p className="text-sm text-muted-foreground italic">{personalCommitment}</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Next Steps
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Immediate Actions</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm">
                      <Clock className="h-3 w-3 text-yellow-500" />
                      Set up weekly learning schedule
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <Clock className="h-3 w-3 text-yellow-500" />
                      Join accountability communities
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <Clock className="h-3 w-3 text-yellow-500" />
                      Schedule mentorship meetings
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Long-term Planning</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm">
                      <Calendar className="h-3 w-3 text-blue-500" />
                      Plan quarterly goal reviews
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <Calendar className="h-3 w-3 text-blue-500" />
                      Schedule annual commitment renewal
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <Calendar className="h-3 w-3 text-blue-500" />
                      Build learning portfolio documentation
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="flex gap-4 mt-6">
                <Button asChild>
                  <a href="/presentation">
                    <Award className="h-4 w-4 mr-2" />
                    View Final Presentation
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="mailto:mentors@example.com">
                    <Mail className="h-4 w-4 mr-2" />
                    Contact Mentors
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