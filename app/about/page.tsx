import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Twitter, Database, MessageSquare, Cpu, Network, Shield, Lock } from 'lucide-react'

function ProjectOverview() {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Project Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4">
          Person Search is an advanced demonstration project showcasing modern web technologies 
          integrated with <strong>OAuth authentication</strong> and <strong>Model Context Protocol (MCP)</strong> capabilities. 
          It provides a comprehensive, secure interface for managing person data through both web UI and AI agent interactions.
        </p>
        <p className="mb-4">
          This project utilizes Next.js 15 with the App Router, React 19, TypeScript, Prisma ORM, 
          Auth.js (NextAuth v5) for OAuth authentication, and a custom MCP server to create a 
          production-ready application that demonstrates enterprise-grade security and AI agent architecture mastery.
        </p>
        <p>
          Key features include OAuth-protected routes, secure session management, asynchronous search functionality, 
          full CRUD operations, database persistence, MCP server integration, and AI agent compatibility.
        </p>
      </CardContent>
    </Card>
  )
}

function AuthenticationArchitecture() {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Authentication Architecture
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="mb-4">
          This application implements enterprise-grade OAuth 2.0 authentication using Auth.js (NextAuth v5) 
          with Google as the OAuth provider. All person data operations require authentication, 
          ensuring secure access to sensitive information.
        </p>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-semibold flex items-center gap-2">
              <Lock className="h-4 w-4" />
              Security Features
            </h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• OAuth 2.0 with Google provider</li>
              <li>• Database-stored sessions</li>
              <li>• CSRF protection</li>
              <li>• Secure token management</li>
              <li>• Route-level protection</li>
            </ul>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-semibold flex items-center gap-2">
              <Cpu className="h-4 w-4" />
              Protected Operations
            </h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Person search and retrieval</li>
              <li>• Create new person records</li>
              <li>• Update existing information</li>
              <li>• Delete person data</li>
              <li>• API endpoint access</li>
            </ul>
          </div>
        </div>

        <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg">
          <h4 className="font-semibold mb-2">Authentication Flow:</h4>
          <p className="text-sm">
            <strong>User</strong> → <strong>Google OAuth</strong> → 
            <strong>Auth.js Session</strong> → <strong>Protected Routes</strong> → 
            <strong>Person CRUD Operations</strong>
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">OAuth 2.0</Badge>
          <Badge variant="secondary">Google Authentication</Badge>
          <Badge variant="secondary">Session Management</Badge>
          <Badge variant="secondary">Enterprise Security</Badge>
        </div>
      </CardContent>
    </Card>
  )
}

function MCPArchitecture() {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Network className="h-5 w-5" />
          MCP Integration Architecture
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="mb-4">
          This application implements a complete Model Context Protocol (MCP) architecture with OAuth protection, 
          enabling Claude Desktop and other AI agents to perform secure CRUD operations on the person database.
        </p>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-semibold flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              MCP Server Components
            </h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• OAuth-protected MCP server</li>
              <li>• 6 CRUD operation tools</li>
              <li>• Zod schema validation</li>
              <li>• Prisma database integration</li>
              <li>• Session-based authentication</li>
            </ul>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-semibold flex items-center gap-2">
              <Cpu className="h-4 w-4" />
              AI Agent Capabilities
            </h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Authenticated CRUD operations</li>
              <li>• Secure data access via AI agents</li>
              <li>• Natural language interactions</li>
              <li>• Real-time database updates</li>
              <li>• Enterprise-grade security</li>
            </ul>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
          <h4 className="font-semibold mb-2">Secure Architecture Flow:</h4>
          <p className="text-sm">
            <strong>Claude Desktop</strong> → <strong>OAuth Authentication</strong> → 
            <strong>MCP Protocol</strong> → <strong>Protected MCP Server</strong> → 
            <strong>Prisma ORM</strong> → <strong>PostgreSQL Database</strong>
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">Model Context Protocol</Badge>
          <Badge variant="secondary">OAuth-Protected AI Integration</Badge>
          <Badge variant="secondary">Claude Desktop Compatible</Badge>
          <Badge variant="secondary">Production Ready</Badge>
        </div>
      </CardContent>
    </Card>
  )
}

function TechnicalStack() {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="h-5 w-5" />
          Technical Stack
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <h4 className="font-semibold">Frontend</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Next.js 15 (App Router)</li>
              <li>• React 19</li>
              <li>• TypeScript</li>
              <li>• Tailwind CSS</li>
              <li>• Shadcn/ui Components</li>
            </ul>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-semibold">Authentication</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Auth.js (NextAuth v5)</li>
              <li>• Google OAuth Provider</li>
              <li>• Prisma Session Adapter</li>
              <li>• Database Sessions</li>
              <li>• CSRF Protection</li>
            </ul>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-semibold">Backend</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Server Actions</li>
              <li>• Prisma ORM</li>
              <li>• PostgreSQL Database</li>
              <li>• Zod Validation</li>
              <li>• Protected API Routes</li>
            </ul>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-semibold">AI Integration</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• OAuth-Protected MCP</li>
              <li>• Claude Desktop Integration</li>
              <li>• Authenticated AI Operations</li>
              <li>• Secure Agent Access</li>
              <li>• Real-time Database Access</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button asChild>
        <Link href="https://www.linkedin.com/in/callumbir/" target="_blank" rel="noopener noreferrer">
          <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
        </Link>
      </Button>
      <Button asChild variant="outline">
        <Link href="https://github.com/gocallum" target="_blank" rel="noopener noreferrer">
          <Github className="mr-2 h-4 w-4" /> GitHub
        </Link>
      </Button>
      <Button asChild variant="secondary">
        <Link href="https://x.com/callumbir">
          <Twitter className="mr-2 h-4 w-4" /> Contact Me
        </Link>
      </Button>
    </div>
  )
}

function DeveloperInfo() {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>About the Developer</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4">
          Hi, I&apos;m <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold">Callum Bir</code>, the developer behind this OAuth-secured Person Search application. I&apos;m passionate about creating 
          secure, efficient, user-friendly applications that leverage cutting-edge AI integration and enterprise-grade security.
        </p>
        <p className="mb-4">
          This project demonstrates mastery of OAuth 2.0 authentication, AI agent architecture, MCP protocol implementation, 
          and production-ready full-stack development. It showcases the seamless integration 
          between traditional web applications, secure authentication systems, and AI agent interactions.
        </p>
        <SocialLinks />
      </CardContent>
    </Card>
  )
}

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">About OAuth-Secured Person Search App</h1>
        <ProjectOverview />
        <AuthenticationArchitecture />
        <MCPArchitecture />
        <TechnicalStack />
        <DeveloperInfo />
        <div className="flex gap-4 mt-8">
          <Button asChild variant="link">
            <Link href="/">
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/auth-setup">
              Auth Setup Guide
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/security">
              Security Features
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/mcp-setup">
              MCP Setup Guide
            </Link>
          </Button>
        </div>
      </main>
    </div>
  )
}

