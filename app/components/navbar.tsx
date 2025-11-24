// app/components/navbar.tsx
'use client'

import Link from 'next/link';
import { Search, Moon, Sun, ChevronDown, LogOut, User } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useSession, signOut } from 'next-auth/react';
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const { data: session, status } = useSession();

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/auth/signin" });
  };

  return (
    <nav className="bg-background shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center">
              <Search className="h-8 w-8 text-primary" aria-hidden="true" />
              <span className="ml-2 text-lg font-semibold text-foreground">Person Search MCP</span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {session && (
              <Link href="/" className="text-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
                Home
              </Link>
            )}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
                  Resources <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href="/auth-setup">Auth Setup</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/security">Security</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/mcp-setup">MCP Setup</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/mcp-demo">MCP Demo</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/github">GitHub</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
                  Portfolio <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href="/projects">Projects</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/demo">System Demo</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/professional">Professional</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/monitoring">Monitoring</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/scalability">Scalability</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/operations">Operations</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/validation">Validation</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/mcp-integration">MCP Integration</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/ai-integration">AI & Intelligence</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/three-graphics">3D Graphics</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/technical-overview">Technical Details</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
                  Week 10 <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href="/presentation">Final Presentation</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/journey">10-Week Journey</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/career-plan">Career Roadmap</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/network">Professional Network</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/open-source">Open Source Plan</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/continued-learning">Learning Commitment</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <Link href="/about" className="text-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
              About
            </Link>
            
            <Link href="/digital-twin" className="text-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg">
              🤖 AI Assistant
            </Link>

            {/* Authentication Section */}
            {status === "loading" ? (
              <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse"></div>
            ) : session ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={session.user?.image || ""} alt={session.user?.name || ""} />
                      <AvatarFallback>
                        {session.user?.name?.charAt(0) || session.user?.email?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      {session.user?.name && (
                        <p className="font-medium">{session.user.name}</p>
                      )}
                      {session.user?.email && (
                        <p className="w-[200px] truncate text-sm text-muted-foreground">
                          {session.user.email}
                        </p>
                      )}
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild variant="default" size="sm">
                <Link href="/auth/signin">
                  <User className="mr-2 h-4 w-4" />
                  Sign In
                </Link>
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle theme"
            >
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}