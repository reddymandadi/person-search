'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { 
  Plug,
  Send,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Users,
  Database,
  Settings,
  Code2,
  Activity,
  Zap,
  Terminal,
  Bot
} from 'lucide-react';

interface MCPTool {
  name: string;
  description: string;
  category: 'person' | 'system' | 'utility' | 'data';
  status: 'available' | 'running' | 'error';
  lastUsed?: string;
  usageCount: number;
}

interface MCPCall {
  id: string;
  tool: string;
  parameters: any;
  result?: any;
  error?: string;
  timestamp: string;
  duration?: number;
  status: 'pending' | 'success' | 'error';
}

export default function MCPIntegrationPage() {
  const [mcpTools, setMcpTools] = useState<MCPTool[]>([]);
  const [mcpCalls, setMcpCalls] = useState<MCPCall[]>([]);
  const [selectedTool, setSelectedTool] = useState<string>('');
  const [parameters, setParameters] = useState<string>('{}');
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Initialize MCP tools
    const tools: MCPTool[] = [
      {
        name: 'list_people',
        description: 'List all people from the database with optional filtering',
        category: 'person',
        status: 'available',
        lastUsed: new Date(Date.now() - 3600000).toISOString(),
        usageCount: 25
      },
      {
        name: 'get_person',
        description: 'Get detailed information about a specific person by ID',
        category: 'person',
        status: 'available',
        lastUsed: new Date(Date.now() - 1800000).toISOString(),
        usageCount: 18
      },
      {
        name: 'create_person',
        description: 'Create a new person record in the database',
        category: 'person',
        status: 'available',
        lastUsed: new Date(Date.now() - 7200000).toISOString(),
        usageCount: 12
      },
      {
        name: 'update_person',
        description: 'Update an existing person record with new information',
        category: 'person',
        status: 'available',
        lastUsed: new Date(Date.now() - 5400000).toISOString(),
        usageCount: 8
      },
      {
        name: 'delete_person',
        description: 'Remove a person record from the database',
        category: 'person',
        status: 'available',
        lastUsed: new Date(Date.now() - 10800000).toISOString(),
        usageCount: 3
      },
      {
        name: 'search_people',
        description: 'Advanced search functionality for finding people by various criteria',
        category: 'person',
        status: 'available',
        lastUsed: new Date(Date.now() - 2700000).toISOString(),
        usageCount: 34
      },
      {
        name: 'system_status',
        description: 'Get current system health and performance metrics',
        category: 'system',
        status: 'available',
        lastUsed: new Date(Date.now() - 900000).toISOString(),
        usageCount: 15
      },
      {
        name: 'export_data',
        description: 'Export people data in various formats (JSON, CSV, XML)',
        category: 'data',
        status: 'available',
        lastUsed: new Date(Date.now() - 14400000).toISOString(),
        usageCount: 6
      },
      {
        name: 'validate_data',
        description: 'Validate person data integrity and consistency',
        category: 'data',
        status: 'available',
        lastUsed: new Date(Date.now() - 21600000).toISOString(),
        usageCount: 4
      },
      {
        name: 'backup_database',
        description: 'Create a backup of the person database',
        category: 'utility',
        status: 'available',
        lastUsed: new Date(Date.now() - 86400000).toISOString(),
        usageCount: 2
      }
    ];

    setMcpTools(tools);
    
    // Simulate connection status
    setIsConnected(Math.random() > 0.2); // 80% chance of being connected

    // Mock recent MCP calls
    const recentCalls: MCPCall[] = [
      {
        id: '1',
        tool: 'search_people',
        parameters: { query: 'John', limit: 10 },
        result: { count: 3, people: ['John Doe', 'John Smith', 'John Wilson'] },
        timestamp: new Date(Date.now() - 300000).toISOString(),
        duration: 245,
        status: 'success'
      },
      {
        id: '2',
        tool: 'get_person',
        parameters: { id: '123' },
        result: { id: '123', name: 'Alice Johnson', email: 'alice@example.com' },
        timestamp: new Date(Date.now() - 600000).toISOString(),
        duration: 156,
        status: 'success'
      },
      {
        id: '3',
        tool: 'system_status',
        parameters: {},
        result: { status: 'healthy', uptime: '24h 15m', users: 42 },
        timestamp: new Date(Date.now() - 900000).toISOString(),
        duration: 89,
        status: 'success'
      },
      {
        id: '4',
        tool: 'create_person',
        parameters: { name: 'Bob Brown', email: 'bob@example.com' },
        error: 'Validation error: Email already exists',
        timestamp: new Date(Date.now() - 1200000).toISOString(),
        duration: 123,
        status: 'error'
      }
    ];

    setMcpCalls(recentCalls);
  }, []);

  const callMCPTool = async () => {
    if (!selectedTool || !isConnected) return;

    setIsLoading(true);
    
    let parsedParams;
    try {
      parsedParams = JSON.parse(parameters);
    } catch (error) {
      alert('Invalid JSON parameters');
      setIsLoading(false);
      return;
    }

    const newCall: MCPCall = {
      id: Date.now().toString(),
      tool: selectedTool,
      parameters: parsedParams,
      timestamp: new Date().toISOString(),
      status: 'pending'
    };

    setMcpCalls(prev => [newCall, ...prev]);

    // Simulate API call
    setTimeout(() => {
      const success = Math.random() > 0.2; // 80% success rate
      const updatedCall: MCPCall = {
        ...newCall,
        status: success ? 'success' : 'error',
        duration: Math.floor(Math.random() * 500) + 100,
        ...(success ? {
          result: generateMockResult(selectedTool, parsedParams)
        } : {
          error: 'Tool execution failed: ' + getRandomError()
        })
      };

      setMcpCalls(prev => prev.map(call => 
        call.id === newCall.id ? updatedCall : call
      ));

      // Update tool usage
      setMcpTools(prev => prev.map(tool =>
        tool.name === selectedTool ? {
          ...tool,
          usageCount: tool.usageCount + 1,
          lastUsed: new Date().toISOString()
        } : tool
      ));

      setIsLoading(false);
    }, Math.random() * 2000 + 1000);
  };

  const generateMockResult = (tool: string, params: any) => {
    switch (tool) {
      case 'list_people':
        return {
          count: Math.floor(Math.random() * 50) + 10,
          people: ['John Doe', 'Jane Smith', 'Bob Johnson'].slice(0, params.limit || 3)
        };
      case 'get_person':
        return {
          id: params.id,
          name: 'Sample Person',
          email: 'sample@example.com',
          createdAt: new Date().toISOString()
        };
      case 'search_people':
        return {
          query: params.query,
          results: Math.floor(Math.random() * 20),
          matches: [`${params.query} Match 1`, `${params.query} Match 2`]
        };
      case 'system_status':
        return {
          status: 'healthy',
          uptime: '25h 42m',
          users: Math.floor(Math.random() * 100) + 20,
          memory: `${Math.floor(Math.random() * 40) + 40}%`
        };
      default:
        return { success: true, message: `${tool} executed successfully` };
    }
  };

  const getRandomError = () => {
    const errors = [
      'Invalid parameters provided',
      'Database connection timeout',
      'Insufficient permissions',
      'Resource not found',
      'Rate limit exceeded'
    ];
    return errors[Math.floor(Math.random() * errors.length)];
  };

  const getToolIcon = (category: string) => {
    switch (category) {
      case 'person': return <Users className="h-4 w-4" />;
      case 'system': return <Activity className="h-4 w-4" />;
      case 'data': return <Database className="h-4 w-4" />;
      case 'utility': return <Settings className="h-4 w-4" />;
      default: return <Code2 className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available': return <Badge className="bg-green-500">Available</Badge>;
      case 'running': return <Badge className="bg-blue-500">Running</Badge>;
      case 'error': return <Badge variant="destructive">Error</Badge>;
      default: return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getCallStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'pending': return <RefreshCw className="h-4 w-4 text-blue-500 animate-spin" />;
      default: return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">MCP Integration</h1>
          <p className="text-muted-foreground">Model Context Protocol tool calling and integration</p>
        </div>
        <div className="flex gap-2">
          <Badge 
            variant="outline" 
            className={`gap-1 ${isConnected ? 'border-green-500' : 'border-red-500'}`}
          >
            <Plug className="h-3 w-3" />
            {isConnected ? 'Connected' : 'Disconnected'}
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Bot className="h-3 w-3" />
            {mcpTools.length} Tools Available
          </Badge>
        </div>
      </div>

      {!isConnected && (
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>MCP Connection Issue</AlertTitle>
          <AlertDescription>
            Unable to connect to the MCP server. Please check the server status and configuration.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Tools</CardTitle>
            <Code2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mcpTools.filter(t => t.status === 'available').length}</div>
            <p className="text-xs text-muted-foreground">ready for use</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Calls</CardTitle>
            <Send className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mcpTools.reduce((acc, tool) => acc + tool.usageCount, 0)}</div>
            <p className="text-xs text-muted-foreground">across all tools</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {((mcpCalls.filter(c => c.status === 'success').length / mcpCalls.length) * 100).toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">call success rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(mcpCalls
                .filter(c => c.duration)
                .reduce((acc, c) => acc + (c.duration || 0), 0) / 
                mcpCalls.filter(c => c.duration).length || 0
              ).toFixed(0)}ms
            </div>
            <p className="text-xs text-muted-foreground">average duration</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="tools" className="space-y-4">
        <TabsList>
          <TabsTrigger value="tools">Available Tools</TabsTrigger>
          <TabsTrigger value="test">Test Tool</TabsTrigger>
          <TabsTrigger value="history">Call History</TabsTrigger>
          <TabsTrigger value="integration">Integration</TabsTrigger>
        </TabsList>

        <TabsContent value="tools" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>MCP Tools</CardTitle>
              <CardDescription>Available Model Context Protocol tools and their status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mcpTools.map((tool) => (
                  <div key={tool.name} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-start gap-3">
                      {getToolIcon(tool.category)}
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{tool.name}</span>
                          <Badge variant="outline" className="text-xs">{tool.category}</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">{tool.description}</div>
                        <div className="text-xs text-muted-foreground">
                          {tool.lastUsed && (
                            <>Last used: {new Date(tool.lastUsed).toLocaleString()} • </>
                          )}
                          {tool.usageCount} calls
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(tool.status)}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedTool(tool.name)}
                        disabled={!isConnected || tool.status !== 'available'}
                      >
                        Test
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="test" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Test MCP Tool</CardTitle>
              <CardDescription>Call MCP tools directly with custom parameters</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Tool</label>
                <select
                  className="w-full p-2 border rounded-md"
                  value={selectedTool}
                  onChange={(e) => setSelectedTool(e.target.value)}
                  disabled={!isConnected}
                >
                  <option value="">Select a tool...</option>
                  {mcpTools
                    .filter(tool => tool.status === 'available')
                    .map((tool) => (
                      <option key={tool.name} value={tool.name}>
                        {tool.name} - {tool.description}
                      </option>
                    ))
                  }
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Parameters (JSON)</label>
                <Textarea
                  placeholder='{"key": "value"}'
                  value={parameters}
                  onChange={(e) => setParameters(e.target.value)}
                  disabled={!isConnected}
                  rows={4}
                />
                <p className="text-xs text-muted-foreground">
                  Enter parameters as valid JSON. Use {} for no parameters.
                </p>
              </div>

              <Button
                onClick={callMCPTool}
                disabled={!selectedTool || !isConnected || isLoading}
                className="w-full"
              >
                {isLoading ? (
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Send className="h-4 w-4 mr-2" />
                )}
                {isLoading ? 'Calling Tool...' : 'Call Tool'}
              </Button>

              {selectedTool && (
                <div className="p-3 bg-muted rounded-lg">
                  <div className="text-sm font-medium">Selected Tool:</div>
                  <div className="text-sm text-muted-foreground">
                    {mcpTools.find(t => t.name === selectedTool)?.description}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Call History</CardTitle>
              <CardDescription>Recent MCP tool calls and their results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mcpCalls.map((call) => (
                  <div key={call.id} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Terminal className="h-4 w-4" />
                        <span className="font-medium">{call.tool}</span>
                        {getCallStatusIcon(call.status)}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(call.timestamp).toLocaleString()}
                        {call.duration && ` • ${call.duration}ms`}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <div className="text-sm font-medium">Parameters:</div>
                        <code className="text-xs bg-muted p-2 rounded block">
                          {JSON.stringify(call.parameters, null, 2)}
                        </code>
                      </div>

                      {call.result && (
                        <div>
                          <div className="text-sm font-medium text-green-600">Result:</div>
                          <code className="text-xs bg-green-50 p-2 rounded block">
                            {JSON.stringify(call.result, null, 2)}
                          </code>
                        </div>
                      )}

                      {call.error && (
                        <div>
                          <div className="text-sm font-medium text-red-600">Error:</div>
                          <code className="text-xs bg-red-50 p-2 rounded block text-red-700">
                            {call.error}
                          </code>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integration" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>MCP Integration Guide</CardTitle>
              <CardDescription>How to integrate MCP tools throughout the portfolio</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Portfolio Component Integration</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    MCP tools can be called from any portfolio component to provide dynamic data and functionality.
                  </p>
                  <code className="text-xs bg-muted p-3 rounded block">
                    {`// Example: Call MCP tool from component
const result = await callMCPTool('search_people', {
  query: 'John',
  limit: 10
});`}
                  </code>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Cross-Component Data Flow</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Use MCP tools to share data between different portfolio sections seamlessly.
                  </p>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• User management across projects</li>
                    <li>• System status integration</li>
                    <li>• Data export capabilities</li>
                    <li>• Real-time updates</li>
                  </ul>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">API Integration</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Expose MCP tools through REST APIs for external access.
                  </p>
                  <code className="text-xs bg-muted p-3 rounded block">
                    {`POST /api/mcp/call
{
  "tool": "list_people",
  "parameters": { "limit": 20 }
}`}
                  </code>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Security & Authentication</h4>
                  <p className="text-sm text-muted-foreground">
                    All MCP tool calls are secured with proper authentication and authorization checks.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}