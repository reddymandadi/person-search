'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import { searchUsers, addUser, deleteUser, updateUser } from '@/app/actions/actions'
import { UserFormData } from '@/app/actions/schemas'
import { Play, Database, MessageSquare, Users } from 'lucide-react'

interface Person {
  id: string
  name: string
  email: string
  phoneNumber: string
  createdAt?: string
  updatedAt?: string
}

export default function MCPDemoPage() {
  const [people, setPeople] = useState<Person[]>([])
  const [loading, setLoading] = useState(false)
  const [testResults, setTestResults] = useState<string[]>([])
  const [newPerson, setNewPerson] = useState<UserFormData>({
    name: '',
    email: '',
    phoneNumber: ''
  })

  useEffect(() => {
    loadPeople()
  }, [])

  const loadPeople = async () => {
    try {
      const result = await searchUsers('')
      setPeople(result)
    } catch (error) {
      console.error('Error loading people:', error)
    }
  }

  const addTestResult = (result: string) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${result}`])
  }

  const testCreatePerson = async () => {
    if (!newPerson.name || !newPerson.email || !newPerson.phoneNumber) {
      toast.error('Please fill in all fields')
      return
    }

    setLoading(true)
    try {
      const result = await addUser(newPerson)
      addTestResult(`✅ Created person: ${result.name} (ID: ${result.id})`)
      setNewPerson({ name: '', email: '', phoneNumber: '' })
      await loadPeople()
      toast.success('Person created successfully!')
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Unknown error'
      addTestResult(`❌ Failed to create person: ${errorMsg}`)
      toast.error('Failed to create person')
    } finally {
      setLoading(false)
    }
  }

  const testSearchPeople = async () => {
    setLoading(true)
    try {
      const result = await searchUsers('John')
      addTestResult(`🔍 Search for "John": Found ${result.length} people`)
      toast.success(`Found ${result.length} people`)
    } catch (error) {
      addTestResult(`❌ Search failed: ${error}`)
      toast.error('Search failed')
    } finally {
      setLoading(false)
    }
  }

  const testUpdatePerson = async (person: Person) => {
    setLoading(true)
    try {
      const updatedData = {
        name: person.name + ' (Updated)',
        email: person.email,
        phoneNumber: person.phoneNumber
      }
      await updateUser(person.id, updatedData)
      addTestResult(`✏️ Updated person: ${person.name}`)
      await loadPeople()
      toast.success('Person updated successfully!')
    } catch (error) {
      addTestResult(`❌ Update failed: ${error}`)
      toast.error('Update failed')
    } finally {
      setLoading(false)
    }
  }

  const testDeletePerson = async (person: Person) => {
    setLoading(true)
    try {
      await deleteUser(person.id)
      addTestResult(`🗑️ Deleted person: ${person.name}`)
      await loadPeople()
      toast.success('Person deleted successfully!')
    } catch (error) {
      addTestResult(`❌ Delete failed: ${error}`)
      toast.error('Delete failed')
    } finally {
      setLoading(false)
    }
  }

  const clearTestResults = () => {
    setTestResults([])
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">MCP Demo & Testing Interface</h1>
        <p className="text-xl text-muted-foreground">
          Live demonstration of MCP server CRUD operations and testing interface
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Live Database Operations */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Live Database Operations
              </CardTitle>
              <CardDescription>
                Test CRUD operations directly on the database
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Create Person */}
              <div className="space-y-2">
                <Label className="text-sm font-semibold">Create New Person</Label>
                <div className="grid gap-2">
                  <Input
                    placeholder="Full Name"
                    value={newPerson.name}
                    onChange={(e) => setNewPerson(prev => ({ ...prev, name: e.target.value }))}
                  />
                  <Input
                    placeholder="Email Address"
                    type="email"
                    value={newPerson.email}
                    onChange={(e) => setNewPerson(prev => ({ ...prev, email: e.target.value }))}
                  />
                  <Input
                    placeholder="Phone Number (04XXXXXXXX)"
                    value={newPerson.phoneNumber}
                    onChange={(e) => setNewPerson(prev => ({ ...prev, phoneNumber: e.target.value }))}
                  />
                  <Button onClick={testCreatePerson} disabled={loading} className="w-full">
                    <Play className="h-4 w-4 mr-2" />
                    Test Create Person
                  </Button>
                </div>
              </div>

              <Separator />

              {/* Search People */}
              <div className="space-y-2">
                <Button onClick={testSearchPeople} disabled={loading} variant="outline" className="w-full">
                  Test Search People
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Current People in Database */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Current People in Database
                <Badge variant="secondary">{people.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {people.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No people in database</p>
                ) : (
                  people.map((person) => (
                    <div key={person.id} className="border rounded-lg p-3 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-sm">{person.name}</p>
                          <p className="text-xs text-muted-foreground">{person.email}</p>
                          <p className="text-xs text-muted-foreground">{person.phoneNumber}</p>
                        </div>
                        <div className="flex gap-1">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => testUpdatePerson(person)}
                            disabled={loading}
                          >
                            Update
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive" 
                            onClick={() => testDeletePerson(person)}
                            disabled={loading}
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* MCP Test Results & Instructions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                MCP Claude Desktop Commands
              </CardTitle>
              <CardDescription>
                Try these commands in Claude Desktop after setting up the MCP server
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-sm font-medium mb-2">Example Commands:</p>
                  <div className="text-xs space-y-1 font-mono">
                    <p>&quot;List all people in the database&quot;</p>
                    <p>&quot;Create a new person named Alice Smith with email alice@example.com and phone 0423456789&quot;</p>
                    <p>&quot;Search for people with name containing &apos;John&apos;&quot;</p>
                    <p>&quot;Update person [ID] to change their name to &apos;Updated Name&apos;&quot;</p>
                    <p>&quot;Delete person with ID [person-id]&quot;</p>
                  </div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded-lg">
                  <p className="text-sm"><strong>Note:</strong> These commands work when the MCP server is properly configured in Claude Desktop. See the setup guide for configuration instructions.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Test Results Log</CardTitle>
              <CardDescription>
                Live log of database operations performed through this interface
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button onClick={clearTestResults} variant="outline" size="sm">
                  Clear Log
                </Button>
                <Textarea
                  value={testResults.join('\n')}
                  readOnly
                  placeholder="Test results will appear here..."
                  className="min-h-48 font-mono text-xs"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>MCP Server Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Database</Badge>
                  <span className="text-sm">SQLite Connected</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Server</Badge>
                  <span className="text-sm">Person CRUD MCP Server v1.0.0</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Tools</Badge>
                  <span className="text-sm">6 CRUD Operations Available</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}