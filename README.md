# Person Search MCP App

🚀 **Production-Ready MCP-Enabled Person Management Application**

## 🌟 Overview

Person Search MCP App is an advanced Next.js application that demonstrates **Model Context Protocol (MCP)** integration for AI agent architecture. It combines modern web technologies with AI agent capabilities, allowing both direct web interaction and Claude Desktop integration for person database management.

## ✨ Key Features

### 🎯 Core Functionality
- **Full CRUD Operations**: Create, Read, Update, Delete person records
- **Real-time Search**: Asynchronous search with instant results
- **Database Persistence**: SQLite/PostgreSQL with Prisma ORM
- **Responsive Design**: Mobile-first UI with Tailwind CSS
- **Dark/Light Mode**: Theme switching support

### 🤖 MCP Integration
- **Custom MCP Server**: TypeScript-based MCP server for person CRUD operations
- **Claude Desktop Compatible**: Full integration with Claude Desktop
- **6 MCP Tools**: Complete set of person management tools for AI agents
- **Natural Language Processing**: AI agents can manage data using natural language commands
- **Live Demo Interface**: Built-in testing interface for MCP operations

### 📚 Built-in Documentation
- **`/mcp-setup`** - Complete setup guide for Claude Desktop integration
- **`/mcp-demo`** - Live testing interface with real-time MCP operations
- **`/github`** - Repository access and documentation
- **`/about`** - Technical architecture and MCP integration details

## 🛠 Technologies Used

### Frontend Stack
- **Next.js 15.1** - React framework with App Router
- **React 19** - Latest React with concurrent rendering
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Shadcn/ui** - Modern UI component library

### Backend & Database
- **Prisma ORM** - Type-safe database operations
- **SQLite/PostgreSQL** - Development/production databases
- **Server Actions** - Next.js server-side operations
- **Zod Validation** - Runtime type validation

### AI Integration
- **Model Context Protocol (MCP)** - AI agent integration standard
- **Custom MCP Server** - Person CRUD operations for AI agents
- **Claude Desktop Integration** - Direct AI agent database access
- **TypeScript MCP SDK** - Production-ready MCP implementation

## 🚀 Quick Start

### Prerequisites
- **Node.js 20+** - Required for Next.js 15.1
- **npm** - Package manager
- **Claude Desktop** - For MCP integration (optional)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/person-search-mcp.git
cd person-search-mcp

# Install dependencies
npm install --legacy-peer-deps

# Set up the database
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed

# Start development server
npm run dev
```

### MCP Server Setup

```bash
# Build the MCP server
cd mcp-server
npm install
npm run build

# Test the MCP server
npm start
```

## 🔧 MCP Integration Guide

### Claude Desktop Configuration

Add this to your Claude Desktop configuration file:

**Windows:** `%APPDATA%\Claude\claude_desktop_config.json`  
**macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`

```json
{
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
}
```

### Available MCP Tools

| Tool | Description |
|------|-------------|
| `create_person` | Add new person to database |
| `get_person` | Retrieve person by ID |
| `search_people` | Search people by name |
| `list_all_people` | Get all people in database |
| `update_person` | Modify person information |
| `delete_person` | Remove person from database |

### Example Claude Commands

```
"List all people in the database"
"Create a new person named John Doe with email john@example.com and phone 0412345678"
"Search for people with name containing 'Smith'"
"Update person [ID] to change their email to newemail@example.com"
"Delete the person with ID [person-id]"
```

## 📁 Project Structure

```
person-search-mcp/
├── app/                          # Next.js app directory
│   ├── components/              # React components
│   ├── actions/                 # Server actions
│   ├── mcp-setup/              # MCP setup guide
│   ├── mcp-demo/               # Live MCP demo
│   ├── github/                 # Repository info
│   └── about/                  # Architecture docs
├── mcp-server/                  # MCP server implementation
│   ├── src/index.ts            # Main MCP server
│   ├── package.json            # MCP dependencies
│   └── dist/                   # Built MCP server
├── prisma/                     # Database schema & migrations
├── lib/                        # Utility functions
└── components/ui/              # UI components
```

## 🎯 Production Deployment

### Vercel Deployment

```bash
# Build for production
npm run build

# Deploy to Vercel
vercel --prod

# Set environment variables
vercel env add DATABASE_URL
```

### Environment Variables

```bash
# Production database (PostgreSQL recommended)
DATABASE_URL="postgresql://user:pass@host:port/db"

# For development (SQLite)
DATABASE_URL="file:./dev.db"
```

## 🧪 Testing MCP Integration

### 1. Web Interface Testing
- Visit `/mcp-demo` for live testing interface
- Perform CRUD operations through the web UI
- Monitor test results in real-time

### 2. Claude Desktop Testing
- Configure Claude Desktop with MCP server
- Use natural language commands to manage people
- Verify database changes through web interface

### 3. Direct MCP Server Testing
```bash
# Test MCP server directly
cd mcp-server
echo '{"method": "tools/list"}' | npm start
```

## 📊 Production Features

- ✅ **Production Database**: PostgreSQL support for scalability
- ✅ **Error Handling**: Comprehensive error management
- ✅ **Type Safety**: Full TypeScript implementation
- ✅ **Performance**: Optimized queries and caching
- ✅ **Security**: Input validation and sanitization
- ✅ **Monitoring**: Built-in logging and debugging
- ✅ **Documentation**: Complete setup and usage guides

## 🎮 Live Demo

🔗 **Production URL**: [https://your-app.vercel.app](https://your-app.vercel.app)

**Demo Features:**
- Full person CRUD operations
- Live MCP server testing
- Claude Desktop integration guide
- Real-time database operations
- Complete documentation

## 🤝 Contributing

Contributions welcome! Please read our contributing guidelines:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🏆 Acknowledgments

- **Anthropic** - For Claude Desktop and MCP protocol
- **Next.js Team** - For the incredible framework
- **Prisma Team** - For excellent ORM
- **Vercel** - For deployment platform

## 📞 Contact

**Callum Bir** - [@callumbir](https://twitter.com/callumbir)  
**Project Link**: [https://github.com/gocallum/person-search-mcp](https://github.com/gocallum/person-search-mcp)  

---

🚀 **Ready for production deployment with full MCP integration!**

