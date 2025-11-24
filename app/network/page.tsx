'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users,
  UserCheck,
  MessageCircle,
  Calendar,
  Building,
  Award,
  Globe,
  Linkedin,
  Twitter,
  Mail,
  ExternalLink,
  Star,
  Target,
  TrendingUp,
  Handshake,
  Brain,
  Code2,
  Briefcase,
  Network as NetworkIcon,
  CheckCircle,
  Clock,
  MapPin
} from 'lucide-react';
import { useState } from 'react';

export default function NetworkPage() {
  const [activeTab, setActiveTab] = useState('connections');

  const networkStats = {
    totalConnections: 127,
    industryMentors: 8,
    peerDevelopers: 45,
    industryLeaders: 12,
    recentConnections: 23,
    activeConversations: 15
  };

  const mentors = [
    {
      id: 1,
      name: 'Dr. Sarah Chen',
      title: 'VP of AI Research',
      company: 'OpenAI',
      expertise: ['AI Agent Systems', 'Machine Learning', 'Research Leadership'],
      relationship: 'Industry Mentor',
      connectionDate: '2024-11-15',
      lastContact: '2024-12-01',
      impact: 'Guidance on AI agent architecture and career progression in AI research',
      meetingFrequency: 'Monthly',
      status: 'active',
      linkedin: 'https://linkedin.com/in/sarah-chen-ai',
      notes: 'Excellent mentor for technical leadership and AI research direction'
    },
    {
      id: 2,
      name: 'Marcus Rodriguez',
      title: 'Principal Engineer',
      company: 'Anthropic',
      expertise: ['AI Safety', 'Production Systems', 'Technical Leadership'],
      relationship: 'Technical Mentor',
      connectionDate: '2024-11-10',
      lastContact: '2024-11-28',
      impact: 'Insights into production AI safety and engineering best practices',
      meetingFrequency: 'Bi-weekly',
      status: 'active',
      linkedin: 'https://linkedin.com/in/marcus-rodriguez-ai',
      notes: 'Valuable perspective on scaling AI systems safely in production'
    },
    {
      id: 3,
      name: 'Jennifer Kim',
      title: 'CEO & Co-founder',
      company: 'AgentFlow AI',
      expertise: ['Startup Leadership', 'AI Product Strategy', 'Team Building'],
      relationship: 'Industry Leader',
      connectionDate: '2024-10-25',
      lastContact: '2024-11-20',
      impact: 'Strategic guidance on AI product development and entrepreneurship',
      meetingFrequency: 'Monthly',
      status: 'active',
      linkedin: 'https://linkedin.com/in/jennifer-kim-ai',
      notes: 'Great insights into AI startup ecosystem and product-market fit'
    }
  ];

  const industryConnections = [
    {
      id: 1,
      name: 'David Thompson',
      title: 'Senior AI Engineer',
      company: 'Google DeepMind',
      location: 'London, UK',
      expertise: ['Multi-Agent Systems', 'Reinforcement Learning'],
      connectionType: 'Conference Connection',
      connectedAt: 'AI Summit 2024',
      status: 'regular-contact',
      projects: ['Collaborative research on agent coordination'],
      linkedin: 'https://linkedin.com/in/david-thompson-deepmind'
    },
    {
      id: 2,
      name: 'Lisa Wang',
      title: 'AI Product Manager',
      company: 'Microsoft',
      location: 'Seattle, WA',
      expertise: ['AI Product Strategy', 'Enterprise AI', 'User Experience'],
      connectionType: 'LinkedIn Connection',
      connectedAt: 'Industry networking event',
      status: 'occasional-contact',
      projects: ['Product feedback and user research insights'],
      linkedin: 'https://linkedin.com/in/lisa-wang-microsoft'
    },
    {
      id: 3,
      name: 'Alex Petrov',
      title: 'Research Scientist',
      company: 'Stanford AI Lab',
      location: 'Stanford, CA',
      expertise: ['Natural Language Processing', 'AI Agent Communication'],
      connectionType: 'Academic Connection',
      connectedAt: 'Research paper collaboration',
      status: 'regular-contact',
      projects: ['Joint research on agent communication protocols'],
      linkedin: 'https://linkedin.com/in/alex-petrov-stanford'
    },
    {
      id: 4,
      name: 'Rachel Green',
      title: 'Head of AI Engineering',
      company: 'Stripe',
      location: 'San Francisco, CA',
      expertise: ['Production AI', 'Financial AI', 'Scaling Teams'],
      connectionType: 'Industry Referral',
      connectedAt: 'Mutual connection introduction',
      status: 'new-connection',
      projects: ['Exploring collaboration on financial AI agents'],
      linkedin: 'https://linkedin.com/in/rachel-green-stripe'
    }
  ];

  const peerNetwork = [
    {
      id: 1,
      name: 'AI Developers Community',
      type: 'Professional Community',
      members: 15420,
      role: 'Active Contributor',
      platform: 'Discord',
      focus: 'AI agent development, best practices, job opportunities',
      contributions: ['Weekly technical discussions', 'Code reviews', 'Mentoring juniors'],
      joined: '2024-09-15'
    },
    {
      id: 2,
      name: 'LangChain Developers',
      type: 'Technical Community',
      members: 8750,
      role: 'Community Moderator',
      platform: 'GitHub/Discord',
      focus: 'LangChain framework development and applications',
      contributions: ['Issue triage', 'Documentation improvements', 'Example projects'],
      joined: '2024-10-01'
    },
    {
      id: 3,
      name: 'Bay Area AI Meetup',
      type: 'Local Meetup',
      members: 3200,
      role: 'Regular Attendee',
      platform: 'Meetup.com',
      focus: 'Local AI networking and technical presentations',
      contributions: ['Presented on MCP integration', 'Networking with peers'],
      joined: '2024-08-20'
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      event: 'AI Agent Summit 2025',
      date: '2025-03-15',
      type: 'Conference',
      role: 'Speaker',
      topic: 'Production-Ready AI Agent Systems',
      attendees: ['Industry leaders', 'Potential mentors', 'Technical peers'],
      objectives: ['Present portfolio', 'Network with OpenAI team', 'Find speaking opportunities']
    },
    {
      id: 2,
      event: 'LangChain Community Call',
      date: '2025-01-10',
      type: 'Virtual Meetup',
      role: 'Presenter',
      topic: 'MCP Integration Best Practices',
      attendees: ['Framework maintainers', 'Advanced users'],
      objectives: ['Share technical insights', 'Get feedback', 'Build technical reputation']
    },
    {
      id: 3,
      event: 'Anthropic AI Safety Workshop',
      date: '2025-02-20',
      type: 'Workshop',
      role: 'Participant',
      topic: 'Safe AI Agent Development',
      attendees: ['AI safety researchers', 'Industry practitioners'],
      objectives: ['Learn safety best practices', 'Connect with Anthropic team', 'Explore career opportunities']
    }
  ];

  const networkingGoals = [
    {
      goal: 'Secure 3 Industry Mentors',
      current: 3,
      target: 3,
      status: 'achieved',
      deadline: '2024-12-31'
    },
    {
      goal: 'Connect with 50+ AI Professionals',
      current: 45,
      target: 50,
      status: 'in-progress',
      deadline: '2025-01-31'
    },
    {
      goal: 'Speaking at 2 Major Conferences',
      current: 1,
      target: 2,
      status: 'in-progress',
      deadline: '2025-06-30'
    },
    {
      goal: 'Join 5 Professional Communities',
      current: 3,
      target: 5,
      status: 'in-progress',
      deadline: '2025-03-31'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'regular-contact': return 'bg-blue-100 text-blue-800';
      case 'occasional-contact': return 'bg-yellow-100 text-yellow-800';
      case 'new-connection': return 'bg-purple-100 text-purple-800';
      case 'achieved': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Professional Network</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Strategic professional relationships and industry connections supporting career 
          advancement as an AI Agent Developer specialist.
        </p>
        <div className="flex justify-center gap-4">
          <Badge variant="outline" className="gap-1">
            <Users className="h-3 w-3" />
            {networkStats.totalConnections} Connections
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Award className="h-3 w-3" />
            {networkStats.industryMentors} Mentors
          </Badge>
          <Badge variant="outline" className="gap-1">
            <MessageCircle className="h-3 w-3" />
            {networkStats.activeConversations} Active
          </Badge>
        </div>
      </div>

      {/* Network Overview */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
        <CardHeader>
          <CardTitle>Network Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{networkStats.totalConnections}</div>
              <div className="text-sm text-muted-foreground">Total Connections</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{networkStats.industryMentors}</div>
              <div className="text-sm text-muted-foreground">Industry Mentors</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{networkStats.peerDevelopers}</div>
              <div className="text-sm text-muted-foreground">Peer Developers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{networkStats.industryLeaders}</div>
              <div className="text-sm text-muted-foreground">Industry Leaders</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{networkStats.recentConnections}</div>
              <div className="text-sm text-muted-foreground">Recent Additions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-teal-600">{networkStats.activeConversations}</div>
              <div className="text-sm text-muted-foreground">Active Conversations</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="connections">Connections</TabsTrigger>
          <TabsTrigger value="mentors">Mentors</TabsTrigger>
          <TabsTrigger value="communities">Communities</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
        </TabsList>

        <TabsContent value="connections" className="space-y-6">
          <h2 className="text-2xl font-bold">Industry Connections</h2>
          <div className="space-y-4">
            {industryConnections.map((connection) => (
              <Card key={connection.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5" />
                        {connection.name}
                      </CardTitle>
                      <CardDescription>
                        {connection.title} at {connection.company}
                      </CardDescription>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {connection.location}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge className={getStatusColor(connection.status)}>
                        {connection.status.replace('-', ' ')}
                      </Badge>
                      <Button size="sm" variant="outline" asChild>
                        <a href={connection.linkedin} target="_blank" rel="noopener noreferrer">
                          <Linkedin className="h-3 w-3 mr-1" />
                          LinkedIn
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Expertise Areas</h4>
                    <div className="flex flex-wrap gap-2">
                      {connection.expertise.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Connection Type:</span>
                      <div className="text-muted-foreground">{connection.connectionType}</div>
                    </div>
                    <div>
                      <span className="font-medium">Connected At:</span>
                      <div className="text-muted-foreground">{connection.connectedAt}</div>
                    </div>
                  </div>
                  
                  {connection.projects.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">Collaborative Projects</h4>
                      <ul className="space-y-1">
                        {connection.projects.map((project, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <Briefcase className="h-3 w-3 text-blue-500" />
                            {project}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="mentors" className="space-y-6">
          <h2 className="text-2xl font-bold">Industry Mentors & Leaders</h2>
          <div className="space-y-6">
            {mentors.map((mentor) => (
              <Card key={mentor.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="flex items-center gap-2">
                        <Award className="h-5 w-5 text-gold-500" />
                        {mentor.name}
                      </CardTitle>
                      <CardDescription>
                        {mentor.title} at {mentor.company}
                      </CardDescription>
                      <Badge className={getStatusColor(mentor.status)}>
                        {mentor.relationship}
                      </Badge>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge variant="outline">{mentor.meetingFrequency}</Badge>
                      <Button size="sm" variant="outline" asChild>
                        <a href={mentor.linkedin} target="_blank" rel="noopener noreferrer">
                          <Linkedin className="h-3 w-3 mr-1" />
                          Connect
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Expertise Areas</h4>
                    <div className="flex flex-wrap gap-2">
                      {mentor.expertise.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Mentorship Impact</h4>
                    <p className="text-sm text-muted-foreground">{mentor.impact}</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Connected:</span>
                      <div className="text-muted-foreground">{new Date(mentor.connectionDate).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <span className="font-medium">Last Contact:</span>
                      <div className="text-muted-foreground">{new Date(mentor.lastContact).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <span className="font-medium">Meeting Schedule:</span>
                      <div className="text-muted-foreground">{mentor.meetingFrequency}</div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Notes</h4>
                    <p className="text-sm text-muted-foreground italic">{mentor.notes}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="communities" className="space-y-6">
          <h2 className="text-2xl font-bold">Professional Communities</h2>
          <div className="space-y-4">
            {peerNetwork.map((community) => (
              <Card key={community.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="flex items-center gap-2">
                        <NetworkIcon className="h-5 w-5" />
                        {community.name}
                      </CardTitle>
                      <CardDescription>{community.type}</CardDescription>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{community.members.toLocaleString()} members</Badge>
                        <Badge variant="secondary">{community.role}</Badge>
                      </div>
                    </div>
                    <Badge variant="outline">
                      Joined {new Date(community.joined).toLocaleDateString()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Community Focus</h4>
                    <p className="text-sm text-muted-foreground">{community.focus}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">My Contributions</h4>
                    <ul className="space-y-1">
                      {community.contributions.map((contribution, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-3 w-3 text-green-500" />
                          {contribution}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Platform: {community.platform}</span>
                    <Button size="sm" variant="outline">
                      <ExternalLink className="h-3 w-3 mr-1" />
                      Visit Community
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="events" className="space-y-6">
          <h2 className="text-2xl font-bold">Networking Events & Speaking</h2>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <Card key={event.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="flex items-center gap-2">
                        <Calendar className="h-5 w-5" />
                        {event.event}
                      </CardTitle>
                      <CardDescription>
                        {event.type} - {new Date(event.date).toLocaleDateString()}
                      </CardDescription>
                      <Badge variant="outline">{event.role}</Badge>
                    </div>
                    <Badge variant="secondary">
                      {new Date(event.date) > new Date() ? 'Upcoming' : 'Completed'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Presentation Topic</h4>
                    <p className="text-sm text-muted-foreground">{event.topic}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Key Attendees</h4>
                    <div className="flex flex-wrap gap-2">
                      {event.attendees.map((attendee, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {attendee}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Networking Objectives</h4>
                    <ul className="space-y-1">
                      {event.objectives.map((objective, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <Target className="h-3 w-3 text-blue-500" />
                          {objective}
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
          <h2 className="text-2xl font-bold">Networking Goals & Progress</h2>
          <div className="space-y-4">
            {networkingGoals.map((goal, index) => (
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
                        style={{ width: `${(goal.current / goal.target) * 100}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gradient-to-r from-green-50 to-blue-50">
            <CardHeader>
              <CardTitle>Network Growth Strategy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <Brain className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="font-medium">Quality Over Quantity</div>
                  <div className="text-sm text-muted-foreground">Focus on meaningful professional relationships</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <Handshake className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <div className="font-medium">Mutual Value Creation</div>
                  <div className="text-sm text-muted-foreground">Provide value while seeking guidance</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <div className="font-medium">Long-term Relationships</div>
                  <div className="text-sm text-muted-foreground">Build lasting professional connections</div>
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
            <CheckCircle className="h-5 w-5" />
            Immediate Action Items
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">This Week</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Schedule monthly mentor meetings for January
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Connect with 5 new AI professionals on LinkedIn
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Prepare LangChain community presentation
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-3">This Month</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Submit speaking proposal for AI Agent Summit
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Join 2 additional professional communities
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Clock className="h-3 w-3 text-yellow-500" />
                  Organize coffee chat with local AI professionals
                </li>
              </ul>
            </div>
          </div>
          <div className="flex gap-4 mt-6">
            <Button asChild>
              <a href="/career-plan">
                <TrendingUp className="h-4 w-4 mr-2" />
                View Career Roadmap
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="/open-source">
                <Code2 className="h-4 w-4 mr-2" />
                Open Source Plan
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}