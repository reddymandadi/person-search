import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, Lock, Eye, Database, Server, Users, Key, AlertTriangle } from "lucide-react"

export default function SecurityPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Security Features</h1>
          <p className="text-xl text-muted-foreground">
            Comprehensive security implementation and protected routes documentation
          </p>
        </div>

        <Alert>
          <Shield className="h-4 w-4" />
          <AlertDescription>
            This application implements enterprise-grade security measures including OAuth 2.0 authentication,
            session management, CSRF protection, and encrypted data transmission.
          </AlertDescription>
        </Alert>

        <div className="grid gap-6">
          {/* Authentication Security */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Authentication Security
              </CardTitle>
              <CardDescription>
                OAuth 2.0 implementation with Google provider
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-semibold">OAuth 2.0 Features:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Authorization Code Flow
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      PKCE (Proof Key for Code Exchange)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      State Parameter Validation
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Secure Token Storage
                    </li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold">Session Security:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Database-stored sessions
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Cryptographically secure tokens
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Automatic session expiry (30 days)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Secure logout with cleanup
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Protected Routes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Protected Routes
              </CardTitle>
              <CardDescription>
                Routes requiring authentication and access control
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    Authentication Required Routes:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Card className="border border-red-200 bg-red-50/50">
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">/ (Home Page)</span>
                          <Badge variant="destructive" className="text-xs">Protected</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          Main dashboard with person search and CRUD operations
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="border border-red-200 bg-red-50/50">
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">/api/people</span>
                          <Badge variant="destructive" className="text-xs">Protected</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          REST API endpoints for person data operations
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    Public Access Routes:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {[
                      { path: "/auth/signin", desc: "Login page" },
                      { path: "/auth/signout", desc: "Logout page" },
                      { path: "/about", desc: "Application info" },
                      { path: "/auth-setup", desc: "Auth documentation" },
                      { path: "/security", desc: "Security features" },
                      { path: "/github", desc: "Repository link" }
                    ].map((route, i) => (
                      <Card key={i} className="border border-green-200 bg-green-50/50">
                        <CardContent className="p-3">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-sm">{route.path}</span>
                            <Badge variant="secondary" className="text-xs">Public</Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            {route.desc}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Middleware Security */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="h-5 w-5" />
                Middleware Protection
              </CardTitle>
              <CardDescription>
                Request-level security and route protection
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Protection Flow:</h4>
                <ol className="list-decimal list-inside space-y-2 text-sm">
                  <li>Request intercepted by Next.js middleware</li>
                  <li>Session validation using Auth.js</li>
                  <li>Route protection check against whitelist</li>
                  <li>Redirect to sign-in if unauthorized</li>
                  <li>Continue to protected resource if authenticated</li>
                </ol>
              </div>
              
              <Alert className="border-yellow-200 bg-yellow-50">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Security Note:</strong> All protected routes automatically redirect
                  unauthenticated users to the sign-in page with a callback URL for seamless
                  return after authentication.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Data Protection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Data Protection
              </CardTitle>
              <CardDescription>
                Database security and data handling measures
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-semibold">Database Security:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      PostgreSQL with SSL encryption
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      Prisma ORM with parameterized queries
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      Connection pooling and rate limiting
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      Environment-based configuration
                    </li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold">API Security:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      Session-based API authentication
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      HTTPS-only in production
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      CORS protection
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      Input validation and sanitization
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Management */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                User Management
              </CardTitle>
              <CardDescription>
                User authentication states and session management
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-green-700">Authenticated State</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Full app access</li>
                    <li>• Person CRUD operations</li>
                    <li>• Profile display</li>
                    <li>• Secure logout</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-yellow-700">Unauthenticated State</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Redirect to sign-in</li>
                    <li>• Access to public pages</li>
                    <li>• Documentation access</li>
                    <li>• OAuth providers shown</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-blue-700">Session Features</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Cross-tab synchronization</li>
                    <li>• Automatic renewal</li>
                    <li>• Secure token refresh</li>
                    <li>• Activity-based expiry</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Security Best Practices */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="h-5 w-5" />
                Security Best Practices
              </CardTitle>
              <CardDescription>
                Implementation of industry-standard security measures
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-semibold">Environment Security:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Environment variable encryption</li>
                    <li>• Secret rotation capability</li>
                    <li>• Production/development separation</li>
                    <li>• Secure credential storage</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold">Runtime Security:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• CSRF token validation</li>
                    <li>• XSS protection headers</li>
                    <li>• Content Security Policy</li>
                    <li>• Secure cookie configuration</li>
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