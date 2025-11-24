import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Code } from 'lucide-react'

export default function MCPSetupPage() {
  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">MCP Server Setup Guide</h1>
        <p className="text-xl text-muted-foreground">
          Step-by-step instructions for setting up the Person CRUD MCP Server with Claude Desktop
        </p>
      </div>

      <div className="grid gap-6">
        {/* Prerequisites */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Badge variant="secondary">Step 1</Badge>
              Prerequisites
            </CardTitle>
            <CardDescription>
              Ensure you have the following installed before proceeding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li><strong>Claude Desktop</strong> - Download from Anthropic</li>
              <li><strong>Node.js</strong> - Version 18 or higher</li>
              <li><strong>Git</strong> - For cloning the repository</li>
            </ul>
          </CardContent>
        </Card>

        {/* Download MCP Server */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Badge variant="secondary">Step 2</Badge>
              Download MCP Server
            </CardTitle>
            <CardDescription>
              Clone or download the Person CRUD MCP Server
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-muted p-4 rounded-lg">
              <code className="text-sm">
                git clone https://github.com/yourusername/person-search-mcp.git<br/>
                cd person-search-mcp/mcp-server
              </code>
            </div>
            <p className="text-sm text-muted-foreground">
              Alternatively, download the source code from the GitHub repository
            </p>
          </CardContent>
        </Card>

        {/* Install Dependencies */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Badge variant="secondary">Step 3</Badge>
              Install Dependencies
            </CardTitle>
            <CardDescription>
              Install the required Node.js packages
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-muted p-4 rounded-lg">
              <code className="text-sm">
                npm install<br/>
                npm run build
              </code>
            </div>
          </CardContent>
        </Card>

        {/* Configure Claude Desktop */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Badge variant="secondary">Step 4</Badge>
              Configure Claude Desktop
            </CardTitle>
            <CardDescription>
              Add the MCP server to Claude Desktop configuration
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm"><strong>Windows:</strong></p>
              <div className="bg-muted p-4 rounded-lg">
                <code className="text-sm">
                  %APPDATA%\\Claude\\claude_desktop_config.json
                </code>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm"><strong>macOS:</strong></p>
              <div className="bg-muted p-4 rounded-lg">
                <code className="text-sm">
                  ~/Library/Application Support/Claude/claude_desktop_config.json
                </code>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm"><strong>Configuration content:</strong></p>
              <div className="bg-muted p-4 rounded-lg overflow-x-auto">
                <pre className="text-xs">
{`{
  "mcpServers": {
    "person-crud": {
      "command": "node",
      "args": [
        "/absolute/path/to/person-search-mcp/mcp-server/dist/index.js"
      ],
      "env": {
        "DATABASE_URL": "file:/absolute/path/to/person-search-mcp/dev.db"
      }
    }
  }
}`}
                </pre>
              </div>
            </div>
            <p className="text-sm text-amber-600">
              <strong>Important:</strong> Replace `/absolute/path/to/person-search-mcp` with the actual path to your downloaded repository.
            </p>
          </CardContent>
        </Card>

        {/* Test Setup */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Badge variant="secondary">Step 5</Badge>
              Test Setup
            </CardTitle>
            <CardDescription>
              Verify the MCP server is working with Claude Desktop
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Restart Claude Desktop after saving the configuration</li>
              <li>Start a new conversation in Claude Desktop</li>
              <li>Try these test commands:</li>
            </ol>
            <div className="bg-muted p-4 rounded-lg">
              <code className="text-sm">
                &quot;List all people in the database&quot;<br/>
                &quot;Create a new person with name John Doe, email john@example.com, and phone 0412345678&quot;<br/>
                &quot;Search for people with name containing &apos;John&apos;&quot;
              </code>
            </div>
          </CardContent>
        </Card>

        {/* Available Tools */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5" />
              Available MCP Tools
            </CardTitle>
            <CardDescription>
              Complete list of Person CRUD operations available through MCP
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-sm">Create & Read</h4>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li><code>create_person</code> - Add new person</li>
                  <li><code>get_person</code> - Get person by ID</li>
                  <li><code>search_people</code> - Search by name</li>
                  <li><code>list_all_people</code> - List everyone</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-sm">Update & Delete</h4>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li><code>update_person</code> - Modify person data</li>
                  <li><code>delete_person</code> - Remove person</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Troubleshooting */}
        <Card>
          <CardHeader>
            <CardTitle>Troubleshooting</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Common Issues</h4>
              <ul className="text-sm space-y-1 list-disc list-inside">
                <li><strong>Path errors:</strong> Ensure absolute paths are used in configuration</li>
                <li><strong>Permission errors:</strong> Make sure Node.js has access to the database file</li>
                <li><strong>Database not found:</strong> Verify DATABASE_URL points to the correct database file</li>
                <li><strong>Tools not appearing:</strong> Restart Claude Desktop after configuration changes</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}