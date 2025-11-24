import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, Key, Lock, Database, Server, Code } from "lucide-react"

export default function AuthSetupPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">OAuth Authentication Setup</h1>
          <p className="text-xl text-muted-foreground">
            Complete guide to implementing Auth.js (NextAuth v5) with Google OAuth
          </p>
        </div>

        <Alert>
          <Shield className="h-4 w-4" />
          <AlertDescription>
            This application uses enterprise-grade OAuth 2.0 authentication with Auth.js (NextAuth v5) 
            for secure user authentication and session management.
          </AlertDescription>
        </Alert>

        <div className="grid gap-6">
          {/* Architecture Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                Authentication Architecture
              </CardTitle>
              <CardDescription>
                Overview of the OAuth implementation structure
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold">Core Components:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Auth.js (NextAuth v5)</li>
                    <li>• Google OAuth Provider</li>
                    <li>• Prisma Database Adapter</li>
                    <li>• Session Management</li>
                    <li>• Route Protection Middleware</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Database Schema:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• AuthUser (authenticated users)</li>
                    <li>• Account (OAuth accounts)</li>
                    <li>• Session (user sessions)</li>
                    <li>• VerificationToken</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="h-5 w-5" />
                OAuth Configuration
              </CardTitle>
              <CardDescription>
                Google OAuth provider setup and environment variables
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Required Environment Variables:</h4>
                  <div className="bg-muted p-4 rounded-lg font-mono text-sm space-y-1">
                    <div>NEXTAUTH_SECRET=&quot;your-secret-key&quot;</div>
                    <div>NEXTAUTH_URL=&quot;https://your-domain.com&quot;</div>
                    <div>GOOGLE_CLIENT_ID=&quot;your-google-client-id&quot;</div>
                    <div>GOOGLE_CLIENT_SECRET=&quot;your-google-client-secret&quot;</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Google Cloud Console Setup:</h4>
                  <ol className="list-decimal list-inside space-y-2 text-sm">
                    <li>Create a project in Google Cloud Console</li>
                    <li>Enable Google+ API</li>
                    <li>Create OAuth 2.0 credentials</li>
                    <li>Set authorized redirect URIs: <code className="bg-muted px-1 rounded">https://your-domain.com/api/auth/callback/google</code></li>
                    <li>Copy Client ID and Client Secret to environment variables</li>
                  </ol>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Auth.js Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="h-5 w-5" />
                Auth.js Implementation
              </CardTitle>
              <CardDescription>
                Core authentication configuration and callbacks
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted p-4 rounded-lg">
                <code className="text-sm">
                  <div className="text-blue-600">{`// lib/auth.ts`}</div>
                  <div>export const {`{ handlers, signIn, signOut, auth }`} = NextAuth({`{`}</div>
                  <div className="ml-2">adapter: PrismaAdapter(prisma),</div>
                  <div className="ml-2">providers: [Google({`{ clientId, clientSecret }`})],</div>
                  <div className="ml-2">session: {`{ strategy: "database" }`},</div>
                  <div className="ml-2">callbacks: {`{ session, jwt }`}</div>
                  <div>{`}`})</div>
                </code>
              </div>
            </CardContent>
          </Card>

          {/* Route Protection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Route Protection
              </CardTitle>
              <CardDescription>
                Middleware implementation for protecting routes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="font-semibold">Protected Routes:</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">/ (Home)</Badge>
                  <Badge variant="secondary">/api/people</Badge>
                </div>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-semibold">Public Routes:</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">/auth/signin</Badge>
                  <Badge variant="outline">/auth/signout</Badge>
                  <Badge variant="outline">/about</Badge>
                  <Badge variant="outline">/auth-setup</Badge>
                  <Badge variant="outline">/security</Badge>
                  <Badge variant="outline">/github</Badge>
                </div>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <code className="text-sm">
                  <div className="text-blue-600">{`// middleware.ts`}</div>
                  <div>const protectedRoutes = [&quot;/&quot;, &quot;/api/people&quot;]</div>
                  <div>if (isProtectedRoute && !session) {`{`}</div>
                  <div className="ml-2">return NextResponse.redirect(&quot;/auth/signin&quot;)</div>
                  <div>{`}`}</div>
                </code>
              </div>
            </CardContent>
          </Card>

          {/* Database Integration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Database Integration
              </CardTitle>
              <CardDescription>
                Prisma adapter for Auth.js with PostgreSQL
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold">Session Storage:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Database-based sessions</li>
                    <li>• 30-day session expiry</li>
                    <li>• Automatic cleanup</li>
                    <li>• Cross-device sync</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">User Management:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• OAuth account linking</li>
                    <li>• Profile synchronization</li>
                    <li>• Email verification</li>
                    <li>• Multi-provider support</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}