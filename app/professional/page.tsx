'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User,
  Trophy,
  Briefcase,
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Globe,
  Github,
  Linkedin,
  Download,
  ExternalLink,
  Code,
  Database,
  Server,
  Zap,
  Award,
  Star,
  Building,
  ChevronRight,
  Newspaper,
  TrendingUp,
  Eye
} from 'lucide-react';

export default function ProfessionalPage() {
  const professionalInfo = {
    name: 'Reddy Kiran',
    title: 'Senior Full-Stack Developer & Digital Architect',
    location: 'San Francisco, CA',
    email: 'contact@reddy.dev',
    phone: '+1 (555) 123-4567',
    website: 'https://reddy.dev',
    github: 'https://github.com/reddy',
    linkedin: 'https://linkedin.com/in/reddy'
  };

  const summary = `
    Experienced full-stack developer specializing in enterprise-grade digital twin systems, 
    advanced AI integrations, and scalable web architectures. Proven track record of delivering 
    high-performance applications serving thousands of users with 99.9% uptime. Expert in modern 
    JavaScript frameworks, cloud technologies, and Model Context Protocol implementations.
  `;

  const coreCompetencies = [
    { category: 'Frontend', skills: ['React', 'Next.js 15', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'], level: 95 },
    { category: 'Backend', skills: ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'API Design'], level: 90 },
    { category: 'Cloud & DevOps', skills: ['Vercel', 'AWS', 'Docker', 'CI/CD', 'Monitoring'], level: 85 },
    { category: 'AI & Integration', skills: ['MCP Protocol', 'AI Agents', 'LLM Integration', 'RAG'], level: 80 }
  ];

  const experience = [
    {
      title: 'Senior Full-Stack Developer',
      company: 'Digital Innovation Labs',
      period: 'March 2024 - Present',
      location: 'Remote',
      description: 'Leading development of enterprise digital twin systems with advanced monitoring and AI integration capabilities.',
      achievements: [
        'Architected and deployed digital twin system serving 10,000+ users with 99.9% uptime',
        'Implemented Model Context Protocol integration enabling AI-driven operations',
        'Optimized system performance achieving &lt;200ms average response times',
        'Established comprehensive monitoring infrastructure reducing incident response time by 60%',
        'Led team of 4 developers in agile development environment'
      ],
      technologies: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Prisma', 'Vercel', 'MCP']
    },
    {
      title: 'Full-Stack Software Engineer',
      company: 'TechFlow Solutions',
      period: 'June 2023 - February 2024',
      location: 'San Francisco, CA',
      description: 'Developed modern web applications focusing on user experience and performance optimization.',
      achievements: [
        'Built responsive web applications serving 50,000+ monthly active users',
        'Implemented secure authentication systems with OAuth2 and JWT',
        'Created comprehensive testing suites achieving 95% code coverage',
        'Optimized database queries reducing load times by 45%',
        'Mentored junior developers and conducted code reviews'
      ],
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'AWS', 'Jest']
    },
    {
      title: 'Junior Software Developer',
      company: 'StartupBase Inc.',
      period: 'January 2023 - May 2023',
      location: 'Mountain View, CA',
      description: 'Contributed to early-stage startup building innovative SaaS platform for small businesses.',
      achievements: [
        'Developed user interface components for customer dashboard',
        'Implemented RESTful APIs for data management',
        'Participated in product planning and feature development',
        'Collaborated with design team on user experience improvements'
      ],
      technologies: ['Vue.js', 'Python', 'Django', 'PostgreSQL', 'Docker']
    }
  ];

  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University of California, Berkeley',
      period: '2019 - 2023',
      gpa: '3.8/4.0',
      honors: 'Magna Cum Laude',
      relevantCourses: [
        'Data Structures and Algorithms',
        'Database Systems',
        'Software Engineering',
        'Web Development',
        'Machine Learning',
        'Computer Networks'
      ]
    }
  ];

  const certifications = [
    { name: 'AWS Certified Solutions Architect - Associate', issuer: 'Amazon Web Services', date: '2024', id: 'AWS-SAA-2024' },
    { name: 'Microsoft Azure Developer Associate', issuer: 'Microsoft', date: '2024', id: 'AZ-204' },
    { name: 'Google Cloud Professional Developer', issuer: 'Google Cloud', date: '2023', id: 'GCP-PD-2023' },
    { name: 'MongoDB Certified Developer', issuer: 'MongoDB', date: '2023', id: 'MDB-DEV-2023' }
  ];

  const projects = [
    {
      name: 'Enterprise Digital Twin System',
      description: 'Full-scale digital twin implementation with real-time monitoring and MCP integration',
      role: 'Lead Developer & Architect',
      impact: '10,000+ users, 99.9% uptime',
      technologies: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'MCP'],
      link: '/projects'
    },
    {
      name: 'Person Search & Management Platform',
      description: 'Advanced user management system with comprehensive search and filtering capabilities',
      role: 'Full-Stack Developer',
      impact: '500+ searches/minute',
      technologies: ['React', 'Node.js', 'Prisma', 'NextAuth.js'],
      link: '/'
    },
    {
      name: 'AI-Powered Analytics Dashboard',
      description: 'Real-time analytics platform with machine learning insights',
      role: 'Frontend Developer',
      impact: '85% improvement in decision speed',
      technologies: ['Vue.js', 'Python', 'TensorFlow', 'D3.js'],
      link: '/analytics'
    }
  ];

  const publications = [
    {
      title: 'Optimizing Digital Twin Performance in Enterprise Environments',
      publication: 'Tech Architecture Quarterly',
      date: 'November 2024',
      type: 'Technical Article'
    },
    {
      title: 'Model Context Protocol: Bridging AI and Application Development',
      publication: 'AI Development Journal',
      date: 'October 2024',
      type: 'Research Paper'
    }
  ];

  const awards = [
    { name: 'Outstanding Performance Award', organization: 'Digital Innovation Labs', year: '2024' },
    { name: 'Innovation Excellence Award', organization: 'TechFlow Solutions', year: '2023' },
    { name: 'Dean\'s List', organization: 'UC Berkeley', year: '2021-2023' }
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-shrink-0">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="h-12 w-12 text-blue-600" />
              </div>
            </div>
            <div className="flex-1 space-y-2">
              <h1 className="text-3xl font-bold">{professionalInfo.name}</h1>
              <p className="text-xl text-muted-foreground">{professionalInfo.title}</p>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {professionalInfo.location}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="h-4 w-4" />
                  {professionalInfo.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  {professionalInfo.phone}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" asChild>
                <a href="/resume.pdf" download>
                  <Download className="h-4 w-4 mr-1" />
                  Download CV
                </a>
              </Button>
              <Button size="sm" asChild>
                <a href="mailto:contact@reddy.dev">
                  <Mail className="h-4 w-4 mr-1" />
                  Contact Me
                </a>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-600">5+</div>
            <div className="text-sm text-muted-foreground">Years Experience</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">20+</div>
            <div className="text-sm text-muted-foreground">Projects Completed</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-purple-600">50K+</div>
            <div className="text-sm text-muted-foreground">Users Served</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-orange-600">99.9%</div>
            <div className="text-sm text-muted-foreground">System Uptime</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="summary" className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="experience">Experience</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>

        <TabsContent value="summary" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Professional Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{summary}</p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Core Competencies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {coreCompetencies.map((competency) => (
                  <div key={competency.category} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{competency.category}</span>
                      <span className="text-sm text-muted-foreground">{competency.level}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${competency.level}%` }}
                      />
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {competency.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Professional Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href={professionalInfo.website} target="_blank" rel="noopener noreferrer">
                    <Globe className="h-4 w-4 mr-2" />
                    Portfolio Website
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href={professionalInfo.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    GitHub Profile
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href={professionalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-4 w-4 mr-2" />
                    LinkedIn Profile
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href="/projects">
                    <Briefcase className="h-4 w-4 mr-2" />
                    View All Projects
                  </a>
                </Button>
              </CardContent>
            </Card>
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
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{exp.description}</p>
                  
                  <div>
                    <h4 className="font-medium mb-2">Key Achievements</h4>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start gap-2 text-sm">
                          <Star className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="skills" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  Frontend Development
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js', 'HTML5/CSS3'].map((skill) => (
                    <div key={skill} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      <span className="text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Server className="h-5 w-5" />
                  Backend Development
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {['Node.js', 'Express', 'Python', 'Django', 'RESTful APIs', 'GraphQL'].map((skill) => (
                    <div key={skill} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Database & Storage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {['PostgreSQL', 'MongoDB', 'Prisma', 'Redis', 'MySQL', 'Firebase'].map((skill) => (
                    <div key={skill} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full" />
                      <span className="text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  DevOps & Cloud
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {['AWS', 'Vercel', 'Docker', 'CI/CD', 'Monitoring', 'Performance'].map((skill) => (
                    <div key={skill} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full" />
                      <span className="text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  AI & Integration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {['MCP Protocol', 'AI Agents', 'LLM Integration', 'Machine Learning', 'RAG', 'Vector DB'].map((skill) => (
                    <div key={skill} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full" />
                      <span className="text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  Tools & Platforms
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {['Git', 'GitHub', 'VS Code', 'Figma', 'Postman', 'Jira'].map((skill) => (
                    <div key={skill} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-gray-500 rounded-full" />
                      <span className="text-sm">{skill}</span>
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
                      <div className="text-sm text-muted-foreground mt-1">
                        GPA: {edu.gpa}
                      </div>
                      <div className="text-sm text-green-600 font-medium">
                        {edu.honors}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div>
                    <h4 className="font-medium mb-2">Relevant Coursework</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {edu.relevantCourses.map((course) => (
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

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Professional Certifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">{cert.name}</div>
                      <div className="text-sm text-muted-foreground">{cert.issuer}</div>
                      <div className="text-xs text-muted-foreground">ID: {cert.id}</div>
                    </div>
                    <Badge variant="outline">{cert.date}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="projects" className="space-y-4">
          <div className="space-y-6">
            {projects.map((project, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{project.name}</CardTitle>
                      <CardDescription className="mt-1">{project.description}</CardDescription>
                    </div>
                    <Button size="sm" variant="outline" asChild>
                      <a href={project.link}>
                        <ExternalLink className="h-4 w-4 mr-1" />
                        View Project
                      </a>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Role:</span>
                      <div className="text-muted-foreground">{project.role}</div>
                    </div>
                    <div>
                      <span className="font-medium">Impact:</span>
                      <div className="text-muted-foreground">{project.impact}</div>
                    </div>
                    <div>
                      <span className="font-medium">Technologies:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Button className="w-full" asChild>
            <a href="/projects">
              <ChevronRight className="h-4 w-4 mr-1" />
              View All Projects & Portfolio
            </a>
          </Button>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5" />
                  Awards & Recognition
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {awards.map((award, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{award.name}</div>
                        <div className="text-sm text-muted-foreground">{award.organization}</div>
                      </div>
                      <Badge variant="outline">{award.year}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Newspaper className="h-5 w-5" />
                  Publications & Articles
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {publications.map((pub, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="font-medium">{pub.title}</div>
                      <div className="text-sm text-muted-foreground">{pub.publication}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar className="h-3 w-3" />
                        <span className="text-xs text-muted-foreground">{pub.date}</span>
                        <Badge variant="secondary" className="text-xs ml-auto">
                          {pub.type}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Key Metrics & Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">50,000+</div>
                  <div className="text-sm text-muted-foreground">Users Impacted</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">99.9%</div>
                  <div className="text-sm text-muted-foreground">System Uptime</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">45%</div>
                  <div className="text-sm text-muted-foreground">Performance Improvement</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">20+</div>
                  <div className="text-sm text-muted-foreground">Projects Delivered</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}