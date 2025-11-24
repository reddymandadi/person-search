# Person CRUD MCP Server

This is a Model Context Protocol (MCP) server that provides CRUD operations for managing people in the Person Search application database.

## Features

- **Create Person**: Add new people to the database
- **Read Person**: Get person by ID or search by name
- **Update Person**: Modify existing person information
- **Delete Person**: Remove people from the database
- **List All**: Get all people in the database

## Installation

1. Navigate to the MCP server directory:
```bash
cd mcp-server
```

2. Install dependencies:
```bash
npm install
```

3. Build the server:
```bash
npm run build
```

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## Claude Desktop Integration

Add this configuration to your Claude Desktop config file:

```json
{
  "mcpServers": {
    "person-crud": {
      "command": "node",
      "args": ["path/to/person-search/mcp-server/dist/index.js"],
      "env": {
        "DATABASE_URL": "file:../dev.db"
      }
    }
  }
}
```

## Available Tools

- `create_person` - Create a new person
- `get_person` - Get person by ID
- `search_people` - Search people by name
- `list_all_people` - List all people
- `update_person` - Update person information
- `delete_person` - Delete a person

## Database Schema

```typescript
{
  id: string;          // Unique identifier
  name: string;        // Full name
  email: string;       // Email address
  phoneNumber: string; // Australian mobile number (04XXXXXXXX)
  createdAt: Date;     // Creation timestamp
  updatedAt: Date;     // Last update timestamp
}
```