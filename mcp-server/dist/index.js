#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema, } from '@modelcontextprotocol/sdk/types.js';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
// Load environment variables from the parent project
dotenv.config({ path: join(__dirname, '../../.env') });
const prisma = new PrismaClient({
    datasources: {
        db: {
            url: process.env.DATABASE_URL || 'file:../dev.db'
        }
    }
});
// Person schema for validation
const PersonSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phoneNumber: z.string().regex(/^04\d{8}$/, "Phone number must be a valid Australian mobile number")
});
const PersonUpdateSchema = PersonSchema.partial();
class PersonCRUDServer {
    server;
    constructor() {
        this.server = new Server({
            name: 'person-crud-server',
            version: '1.0.0',
        }, {
            capabilities: {
                tools: {},
            },
        });
        this.setupToolHandlers();
        // Error handling
        this.server.onerror = (error) => console.error('[MCP Error]', error);
        process.on('SIGINT', async () => {
            await prisma.$disconnect();
            process.exit(0);
        });
    }
    setupToolHandlers() {
        this.server.setRequestHandler(ListToolsRequestSchema, async () => {
            return {
                tools: [
                    {
                        name: 'create_person',
                        description: 'Create a new person in the database',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                name: {
                                    type: 'string',
                                    description: 'Full name of the person',
                                },
                                email: {
                                    type: 'string',
                                    description: 'Email address of the person',
                                },
                                phoneNumber: {
                                    type: 'string',
                                    description: 'Australian mobile phone number (format: 04XXXXXXXX)',
                                },
                            },
                            required: ['name', 'email', 'phoneNumber'],
                        },
                    },
                    {
                        name: 'get_person',
                        description: 'Get a person by ID',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                id: {
                                    type: 'string',
                                    description: 'Unique identifier of the person',
                                },
                            },
                            required: ['id'],
                        },
                    },
                    {
                        name: 'search_people',
                        description: 'Search for people by name',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                query: {
                                    type: 'string',
                                    description: 'Search query to match against person names',
                                },
                            },
                            required: ['query'],
                        },
                    },
                    {
                        name: 'list_all_people',
                        description: 'List all people in the database',
                        inputSchema: {
                            type: 'object',
                            properties: {},
                        },
                    },
                    {
                        name: 'update_person',
                        description: 'Update an existing person',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                id: {
                                    type: 'string',
                                    description: 'Unique identifier of the person to update',
                                },
                                name: {
                                    type: 'string',
                                    description: 'Updated full name of the person',
                                },
                                email: {
                                    type: 'string',
                                    description: 'Updated email address of the person',
                                },
                                phoneNumber: {
                                    type: 'string',
                                    description: 'Updated Australian mobile phone number',
                                },
                            },
                            required: ['id'],
                        },
                    },
                    {
                        name: 'delete_person',
                        description: 'Delete a person from the database',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                id: {
                                    type: 'string',
                                    description: 'Unique identifier of the person to delete',
                                },
                            },
                            required: ['id'],
                        },
                    },
                ],
            };
        });
        this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
            const { name, arguments: args } = request.params;
            try {
                switch (name) {
                    case 'create_person': {
                        const validatedData = PersonSchema.parse(args);
                        const person = await prisma.user.create({
                            data: validatedData,
                        });
                        return {
                            content: [
                                {
                                    type: 'text',
                                    text: `Successfully created person: ${JSON.stringify(person, null, 2)}`,
                                },
                            ],
                        };
                    }
                    case 'get_person': {
                        const { id } = args;
                        const person = await prisma.user.findUnique({
                            where: { id },
                        });
                        if (!person) {
                            return {
                                content: [
                                    {
                                        type: 'text',
                                        text: `Person with ID ${id} not found`,
                                    },
                                ],
                                isError: true,
                            };
                        }
                        return {
                            content: [
                                {
                                    type: 'text',
                                    text: `Found person: ${JSON.stringify(person, null, 2)}`,
                                },
                            ],
                        };
                    }
                    case 'search_people': {
                        const { query } = args;
                        const people = await prisma.user.findMany({
                            where: {
                                name: {
                                    contains: query,
                                },
                            },
                            orderBy: {
                                name: 'asc',
                            },
                        });
                        return {
                            content: [
                                {
                                    type: 'text',
                                    text: `Found ${people.length} people matching "${query}": ${JSON.stringify(people, null, 2)}`,
                                },
                            ],
                        };
                    }
                    case 'list_all_people': {
                        const people = await prisma.user.findMany({
                            orderBy: {
                                name: 'asc',
                            },
                        });
                        return {
                            content: [
                                {
                                    type: 'text',
                                    text: `All people in database (${people.length} total): ${JSON.stringify(people, null, 2)}`,
                                },
                            ],
                        };
                    }
                    case 'update_person': {
                        const { id, ...updateData } = args;
                        const validatedData = PersonUpdateSchema.parse(updateData);
                        const person = await prisma.user.update({
                            where: { id },
                            data: validatedData,
                        });
                        return {
                            content: [
                                {
                                    type: 'text',
                                    text: `Successfully updated person: ${JSON.stringify(person, null, 2)}`,
                                },
                            ],
                        };
                    }
                    case 'delete_person': {
                        const { id } = args;
                        await prisma.user.delete({
                            where: { id },
                        });
                        return {
                            content: [
                                {
                                    type: 'text',
                                    text: `Successfully deleted person with ID: ${id}`,
                                },
                            ],
                        };
                    }
                    default:
                        return {
                            content: [
                                {
                                    type: 'text',
                                    text: `Unknown tool: ${name}`,
                                },
                            ],
                            isError: true,
                        };
                }
            }
            catch (error) {
                return {
                    content: [
                        {
                            type: 'text',
                            text: `Error: ${error instanceof Error ? error.message : String(error)}`,
                        },
                    ],
                    isError: true,
                };
            }
        });
    }
    async run() {
        const transport = new StdioServerTransport();
        await this.server.connect(transport);
        console.error('Person CRUD MCP Server running on stdio');
    }
}
const server = new PersonCRUDServer();
server.run().catch(console.error);
//# sourceMappingURL=index.js.map