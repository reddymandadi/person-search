'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Send, Loader2, Brain, Zap } from 'lucide-react'

interface QueryResponse {
  answer: string
  sources: string[]
  metadata?: {
    relevanceScore: number
    processingTime: number
    sourceCount: number
  }
}

const SAMPLE_QUERIES = [
  "What are your key technical skills?",
  "Tell me about your leadership experience",
  "What projects have you worked on recently?",
  "How do you handle challenging deadlines?",
  "What's your experience with team management?",
  "Can you describe a difficult problem you solved?",
  "What are your career achievements?",
  "How do you approach learning new technologies?",
]

export default function QueryInterface() {
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState<QueryResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    setIsLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/digital-twin/rag', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: query.trim() }),
      })

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`)
      }

      const data = await res.json()
      setResponse(data)
    } catch (err) {
      console.error('Query error:', err)
      setError(err instanceof Error ? err.message : 'Failed to process query')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSampleQuery = (sampleQuery: string) => {
    setQuery(sampleQuery)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Feature Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <Card className="border-blue-200 bg-blue-50 dark:bg-blue-950">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Brain className="h-8 w-8 text-blue-600" />
              <div>
                <h3 className="font-semibold">AI-Powered Responses</h3>
                <p className="text-sm text-muted-foreground">Advanced RAG technology for accurate answers</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-green-200 bg-green-50 dark:bg-green-950">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Zap className="h-8 w-8 text-green-600" />
              <div>
                <h3 className="font-semibold">OAuth Protected</h3>
                <p className="text-sm text-muted-foreground">Secure access through authentication</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sample Queries */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Sample Questions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_QUERIES.map((sampleQuery, index) => (
              <Badge
                key={index}
                variant="outline"
                className="cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                onClick={() => handleSampleQuery(sampleQuery)}
              >
                {sampleQuery}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Query Input */}
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask me about professional experience, skills, projects, achievements, or any career-related question..."
              className="min-h-[120px] resize-none"
            />
            <Button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="w-full"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing Query...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Ask AI Assistant
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Error Display */}
      {error && (
        <Card className="border-destructive bg-destructive/5">
          <CardContent className="pt-6">
            <div className="text-destructive">
              <strong>Error:</strong> {error}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Response Display */}
      {response && (
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-green-600" />
              AI Response
            </CardTitle>
            {response.metadata && (
              <div className="flex gap-2 text-sm text-muted-foreground">
                <Badge variant="secondary">
                  Relevance: {(response.metadata.relevanceScore * 100).toFixed(1)}%
                </Badge>
                <Badge variant="secondary">
                  Processing: {response.metadata.processingTime}ms
                </Badge>
                <Badge variant="secondary">
                  Sources: {response.metadata.sourceCount}
                </Badge>
              </div>
            )}
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="prose prose-neutral dark:prose-invert max-w-none">
                <p className="whitespace-pre-wrap leading-relaxed">{response.answer}</p>
              </div>

              {response.sources.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Zap className="h-4 w-4" />
                    Knowledge Sources:
                  </h4>
                  <div className="space-y-2">
                    {response.sources.map((source, index) => (
                      <div
                        key={index}
                        className="p-3 bg-muted rounded-md text-sm border-l-4 border-blue-500"
                      >
                        {source}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}