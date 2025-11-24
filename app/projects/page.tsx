'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User,
  Briefcase,
  Award,
  Code2,
  Database,
  Globe,
  Github,
  ExternalLink,
  Calendar,
  MapPin,
  Mail,
  Phone,
  Star,
  Building,
  GraduationCap
} from 'lucide-react';

export default function ProjectsPage() {
  const projects = [
    {
      id: 'digital-twin',
      title: 'Digital Twin Portfolio System',
      description: 'Enterprise-grade digital twin system with advanced MCP integration, real-time monitoring, and scalable architecture',
      category: 'Full-Stack Development',
      technologies: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Prisma', 'MCP', 'Vercel'],
      features: [
        'Production-ready monitoring dashboard',
        'Advanced MCP tool integration',
        'Real-time performance metrics',
        'Scalable architecture design',
        'Comprehensive system validation'
      ],
      highlights: {
        users: '1000+',
        uptime: '99.9%',
        performance: '<200ms',
        monitoring: '24/7'
      },
      links: {
        live: 'https://digital-twin-portfolio.vercel.app',
        github: 'https://github.com/reddy/digital-twin-portfolio-system',
        demo: '/demo'
      },
      timeline: {
        started: '2024-10-01',
        completed: '2024-11-23',
        duration: '8 weeks'
      },
      challenges: [
        'Implementing real-time monitoring at scale',
        'MCP integration with complex workflows',
        'Performance optimization for enterprise load'
      ],
      solutions: [
        'Custom monitoring infrastructure with WebSocket updates',
        'Advanced MCP tool orchestration layer',
        'Database query optimization and connection pooling'
      ]
    },
    {
      id: 'person-search',
      title: 'Person Search & Management System',
      description: 'Advanced user management system with CRUD operations, authentication, and comprehensive search capabilities',
      category: 'Database Management',
      technologies: ['Next.js', 'NextAuth.js', 'Prisma', 'PostgreSQL', 'shadcn/ui'],
      features: [
        'Advanced search and filtering',
        'Real-time user profile management',
        'Secure authentication system',
        'Responsive design implementation',
        'Type-safe database operations'
      ],
      highlights: {
        records: '10K+',
        searches: '500/min',
        accuracy: '99.5%',
        security: 'OAuth2'
      },
      links: {
        live: 'https://person-search.vercel.app',
        github: 'https://github.com/reddy/person-search',
        demo: '/'
      },
      timeline: {
        started: '2024-09-15',
        completed: '2024-10-20',
        duration: '5 weeks'
      },
      challenges: [
        'Complex search functionality with multiple filters',
        'Optimizing database queries for large datasets',
        'Implementing secure user authentication'
      ],
      solutions: [
        'Advanced indexing strategy and query optimization',
        'Connection pooling and caching implementation',
        'NextAuth.js with multiple OAuth providers'
      ]
    },
    {
      id: 'mcp-server',
      title: 'MCP Server Implementation',
      description: 'Model Context Protocol server enabling AI agents to interact with external systems and data sources',
      category: 'AI Integration',
      technologies: ['TypeScript', 'Node.js', 'MCP Protocol', 'WebSockets', 'JSON-RPC'],
      features: [
        'Complete MCP protocol implementation',
        'Real-time tool calling capabilities',
        'Robust error handling and validation',
        'Comprehensive logging and monitoring',
        'Scalable architecture design'
      ],
      highlights: {
        tools: '15+',
        calls: '1000+',
        latency: '<50ms',
        uptime: '99.8%'
      },
      links: {
        live: '/mcp-integration',
        github: 'https://github.com/reddy/mcp-server',
        demo: '/mcp-demo'
      },
      timeline: {
        started: '2024-10-15',
        completed: '2024-11-10',
        duration: '4 weeks'
      },
      challenges: [
        'Implementing complex MCP protocol specifications',
        'Managing concurrent tool executions',
        'Ensuring reliable message delivery'
      ],
      solutions: [
        'Modular architecture with plugin system',
        'Advanced queue management for concurrent requests',
        'Robust error handling with retry mechanisms'
      ]
    },
    {
      id: 'portfolio-cv',
      title: 'Interactive Digital CV',
      description: 'Modern, responsive digital curriculum vitae with interactive elements and professional presentation',
      category: 'Frontend Development',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Next.js'],
      features: [
        'Interactive timeline visualization',
        'Responsive design across all devices',
        'Modern animations and transitions',
        'Print-optimized layouts',
        'SEO-optimized structure'
      ],
      highlights: {
        views: '5K+',
        engagement: '85%',
        mobile: '100%',
        performance: '95+'
      },
      links: {
        live: 'https://cv.reddy.dev',
        github: 'https://github.com/reddy/digital-cv',
        demo: '/professional'
      },
      timeline: {
        started: '2024-09-01',
        completed: '2024-09-30',
        duration: '4 weeks'
      },
      challenges: [
        'Creating engaging interactive elements',
        'Ensuring print compatibility',
        'Optimizing for various screen sizes'
      ],
      solutions: [
        'Custom animation library with performance optimization',
        'CSS print media queries and layout adjustments',
        'Responsive design with mobile-first approach'
      ]
    }
  ];

  const skills = [
    { category: 'Frontend', technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'], level: 95 },
    { category: 'Backend', technologies: ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'API Design'], level: 90 },
    { category: 'DevOps', technologies: ['Vercel', 'Docker', 'CI/CD', 'Monitoring', 'Performance'], level: 85 },
    { category: 'AI/ML', technologies: ['MCP', 'AI Agents', 'LLMs', 'RAG', 'Vector Databases'], level: 80 }
  ];

  const experience = [
    {
      title: 'Full-Stack Developer',
      company: 'Digital Innovation Labs',
      period: '2024 - Present',
      location: 'Remote',
      description: 'Leading development of enterprise-grade applications with focus on scalability and performance',
      achievements: [
        'Designed and implemented digital twin architecture serving 10K+ users',
        'Integrated advanced MCP protocols for AI agent interactions',
        'Optimized system performance resulting in 40% improvement in response times',
        'Established monitoring and alerting infrastructure for 99.9% uptime'
      ]
    },
    {
      title: 'Software Engineer',
      company: 'Tech Solutions Inc.',
      period: '2023 - 2024',
      location: 'San Francisco, CA',
      description: 'Developed modern web applications using cutting-edge technologies and best practices',
      achievements: [
        'Built responsive web applications serving 50K+ monthly users',
        'Implemented secure authentication systems with OAuth2 integration',
        'Created comprehensive testing suites with 95% code coverage',
        'Collaborated with cross-functional teams in agile development environment'
      ]
    }
  ];

  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University of Technology',
      period: '2020 - 2024',
      gpa: '3.8/4.0',
      relevant: ['Data Structures & Algorithms', 'Database Systems', 'Web Development', 'Software Engineering']
    }
  ];

  const certifications = [
    { name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', date: '2024' },
    { name: 'Microsoft Azure Developer Associate', issuer: 'Microsoft', date: '2024' },
    { name: 'Google Cloud Professional Developer', issuer: 'Google Cloud', date: '2023' }
  ];

  const getTechBadgeColor = (tech: string) => {
    const colors: Record<string, string> = {
      'Next.js': 'bg-black text-white',
      'React': 'bg-blue-500 text-white',
      'TypeScript': 'bg-blue-600 text-white',
      'PostgreSQL': 'bg-blue-800 text-white',
      'Node.js': 'bg-green-600 text-white',
      'Prisma': 'bg-gray-800 text-white'
    };
    return colors[tech] || 'bg-gray-500 text-white';
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Professional Portfolio</h1>
          <p className="text-muted-foreground">Comprehensive showcase of projects, skills, and professional experience</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="gap-1">
            <Briefcase className="h-3 w-3" />
            {projects.length} Major Projects
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Award className="h-3 w-3" />
            Full-Stack Developer
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="projects" className="space-y-4">
        <TabsList>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="experience">Experience</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="contact">Contact</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-4">
          <div className="space-y-6">
            {projects.map((project) => (
              <Card key={project.id} className="overflow-hidden">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-xl">{project.title}</CardTitle>
                      <CardDescription className="text-base">{project.description}</CardDescription>
                      <Badge variant="outline">{project.category}</Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" asChild>
                        <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                          <Globe className="h-4 w-4 mr-1" />
                          Live
                        </a>
                      </Button>
                      <Button size="sm" variant="outline" asChild>
                        <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-1" />
                          Code
                        </a>
                      </Button>
                      <Button size="sm" asChild>
                        <a href={project.links.demo}>
                          <ExternalLink className="h-4 w-4 mr-1" />
                          Demo
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {Object.entries(project.highlights).map(([key, value]) => (
                      <div key={key} className="text-center p-3 border rounded-lg">
                        <div className="text-lg font-bold">{value}</div>
                        <div className="text-sm text-muted-foreground capitalize">{key}</div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} className={getTechBadgeColor(tech)}>
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Key Features</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-1 text-sm">
                        {project.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium mb-2">Technical Challenges</h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          {project.challenges.map((challenge, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-red-500 mt-1">•</span>
                              {challenge}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Solutions Implemented</h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          {project.solutions.map((solution, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-green-500 mt-1">•</span>
                              {solution}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {project.timeline.duration}
                      </span>
                      <span>Started: {new Date(project.timeline.started).toLocaleDateString()}</span>
                      <span>Completed: {new Date(project.timeline.completed).toLocaleDateString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="experience" className="space-y-4">
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{exp.title}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <Building className="h-4 w-4" />
                        {exp.company}
                        <MapPin className="h-4 w-4 ml-2" />
                        {exp.location}
                      </CardDescription>
                    </div>
                    <Badge variant="outline">{exp.period}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{exp.description}</p>
                  <div>
                    <h4 className="font-medium mb-2">Key Achievements</h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start gap-2 text-sm">
                          <Star className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="skills" className="space-y-4">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Technical Skills</CardTitle>
                <CardDescription>Proficiency levels across different technology categories</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {skills.map((skillGroup) => (
                    <div key={skillGroup.category}>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{skillGroup.category}</h4>
                        <span className="text-sm font-medium">{skillGroup.level}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2 mb-3">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-500" 
                          style={{ width: `${skillGroup.level}%` }}
                        />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {skillGroup.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Certifications</CardTitle>
                <CardDescription>Professional certifications and achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {certifications.map((cert, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Award className="h-5 w-5 text-yellow-500" />
                        <div>
                          <div className="font-medium">{cert.name}</div>
                          <div className="text-sm text-muted-foreground">{cert.issuer}</div>
                        </div>
                      </div>
                      <Badge variant="outline">{cert.date}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="education" className="space-y-4">
          <div className="space-y-6">
            {education.map((edu, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <GraduationCap className="h-5 w-5" />
                        {edu.degree}
                      </CardTitle>
                      <CardDescription className="mt-1">{edu.institution}</CardDescription>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline">{edu.period}</Badge>
                      <div className="text-sm text-muted-foreground mt-1">GPA: {edu.gpa}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div>
                    <h4 className="font-medium mb-2">Relevant Coursework</h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.relevant.map((course) => (
                        <Badge key={course} variant="secondary" className="text-xs">
                          {course}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="contact" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Get In Touch</CardTitle>
              <CardDescription>Let's connect and discuss opportunities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Contact Information</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-muted-foreground" />
                      <span>contact@reddy.dev</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-muted-foreground" />
                      <span>+1 (555) 123-4567</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-muted-foreground" />
                      <span>San Francisco, CA</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium">Professional Links</h4>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="https://github.com/reddy" target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        GitHub Profile
                      </a>
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="https://linkedin.com/in/reddy" target="_blank" rel="noopener noreferrer">
                        <User className="h-4 w-4 mr-2" />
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
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}