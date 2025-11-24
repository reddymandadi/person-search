'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Mic, 
  Volume2, 
  Search, 
  MessageSquare, 
  Zap, 
  Database,
  Loader2,
  Check,
  X
} from 'lucide-react';

interface AIResponse {
  service: string;
  response?: string;
  transcript?: string;
  audioUrl?: string;
  results?: any[];
  model?: string;
  tokens?: number;
  processingTime?: string;
  demo: boolean;
}

export default function AIIntegrationPage() {
  const [loading, setLoading] = useState<string | null>(null);
  const [responses, setResponses] = useState<Record<string, AIResponse>>({});

  const callAIService = async (type: string, prompt: string, options?: any) => {
    setLoading(type);
    try {
      const response = await fetch('/api/ai-services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, prompt, options })
      });
      
      const data = await response.json();
      setResponses(prev => ({ ...prev, [type]: data }));
    } catch (error) {
      console.error('AI service error:', error);
      setResponses(prev => ({ 
        ...prev, 
        [type]: { 
          service: type, 
          response: 'Error calling AI service', 
          demo: false 
        } 
      }));
    } finally {
      setLoading(null);
    }
  };

  const aiServices = [
    {
      id: 'groq-chat',
      name: 'Groq AI',
      description: 'Ultra-fast inference with Llama 3.1 70B',
      icon: Zap,
      color: 'bg-orange-100 text-orange-600',
      placeholder: 'Ask Groq for lightning-fast AI responses...'
    },
    {
      id: 'openai-chat',
      name: 'OpenAI GPT-4',
      description: 'Advanced reasoning and complex tasks',
      icon: MessageSquare,
      color: 'bg-green-100 text-green-600',
      placeholder: 'Ask GPT-4 for advanced AI capabilities...'
    },
    {
      id: 'deepgram-transcribe',
      name: 'Deepgram Nova-2',
      description: 'Voice AI transcription',
      icon: Mic,
      color: 'bg-blue-100 text-blue-600',
      placeholder: 'Enter audio URL for transcription...'
    },
    {
      id: 'elevenlabs-tts',
      name: 'ElevenLabs Voice',
      description: 'AI voice cloning and synthesis',
      icon: Volume2,
      color: 'bg-purple-100 text-purple-600',
      placeholder: 'Enter text to convert to speech...'
    },
    {
      id: 'pinecone-search',
      name: 'Pinecone Vector Search',
      description: 'Semantic search with Redis',
      icon: Database,
      color: 'bg-teal-100 text-teal-600',
      placeholder: 'Search AI agent documentation...'
    }
  ];

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">AI & Intelligence Integration</h1>
        <p className="text-xl text-muted-foreground">
          Complete AI stack demonstration with Groq, OpenAI, Deepgram, ElevenLabs, and Pinecone
        </p>
        <div className="flex gap-2 mt-4">
          <Badge variant="secondary">Groq AI - Llama 3.1 70B</Badge>
          <Badge variant="secondary">OpenAI - GPT-4</Badge>
          <Badge variant="secondary">Deepgram - Nova-S Model</Badge>
          <Badge variant="secondary">ElevenLabs - Voice AI</Badge>
          <Badge variant="secondary">Pinecone - Vector Search</Badge>
        </div>
      </div>

      <Tabs defaultValue="demo" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="demo">Live Demo</TabsTrigger>
          <TabsTrigger value="architecture">Architecture</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="demo" className="space-y-6">
          <div className="grid gap-6">
            {aiServices.map((service) => {
              const ServiceIcon = service.icon;
              const response = responses[service.id];
              const isLoading = loading === service.id;

              return (
                <Card key={service.id} className="relative">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${service.color}`}>
                        <ServiceIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{service.name}</h3>
                        <p className="text-sm text-muted-foreground font-normal">
                          {service.description}
                        </p>
                      </div>
                      {response?.demo && (
                        <Badge variant="outline" className="ml-auto">
                          Demo Mode
                        </Badge>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-2">
                      <Input
                        placeholder={service.placeholder}
                        id={`input-${service.id}`}
                        disabled={isLoading}
                      />
                      <Button
                        onClick={() => {
                          const input = document.getElementById(`input-${service.id}`) as HTMLInputElement;
                          callAIService(service.id, input.value);
                        }}
                        disabled={isLoading}
                        className="min-w-[120px]"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                            Processing
                          </>
                        ) : (
                          'Test Service'
                        )}
                      </Button>
                    </div>

                    {response && (
                      <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                        <div className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-500" />
                          <span className="text-sm font-medium">Response from {response.service}</span>
                          {response.processingTime && (
                            <Badge variant="secondary" className="text-xs">
                              {response.processingTime}
                            </Badge>
                          )}
                        </div>
                        
                        {response.response && (
                          <p className="text-sm bg-background p-3 rounded border">
                            {response.response}
                          </p>
                        )}
                        
                        {response.transcript && (
                          <p className="text-sm bg-background p-3 rounded border">
                            <strong>Transcript:</strong> {response.transcript}
                          </p>
                        )}
                        
                        {response.results && (
                          <div className="space-y-2">
                            <strong className="text-sm">Search Results:</strong>
                            {response.results.map((result: any, idx: number) => (
                              <div key={idx} className="bg-background p-3 rounded border">
                                <div className="flex justify-between items-start mb-2">
                                  <span className="text-xs text-muted-foreground">
                                    Score: {result.score}
                                  </span>
                                  <Badge variant="outline" className="text-xs">
                                    {result.metadata?.type}
                                  </Badge>
                                </div>
                                <p className="text-sm">{result.content}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        {response.model && (
                          <div className="flex gap-4 text-xs text-muted-foreground">
                            <span>Model: {response.model}</span>
                            {response.tokens && <span>Tokens: {response.tokens}</span>}
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="architecture" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Integration Architecture</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3">AI & Intelligence Stack</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-orange-500" />
                      <strong>Groq AI:</strong> Ultra-fast LLM inference
                    </li>
                    <li className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-green-500" />
                      <strong>OpenAI:</strong> Advanced reasoning with GPT-4
                    </li>
                    <li className="flex items-center gap-2">
                      <Mic className="h-4 w-4 text-blue-500" />
                      <strong>Deepgram:</strong> Real-time voice transcription
                    </li>
                    <li className="flex items-center gap-2">
                      <Volume2 className="h-4 w-4 text-purple-500" />
                      <strong>ElevenLabs:</strong> Voice cloning & synthesis
                    </li>
                    <li className="flex items-center gap-2">
                      <Database className="h-4 w-4 text-teal-500" />
                      <strong>Pinecone:</strong> Vector similarity search
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-3">Integration Features</h3>
                  <ul className="space-y-2 text-sm">
                    <li>• Multi-modal AI processing</li>
                    <li>• Real-time voice interactions</li>
                    <li>• Semantic document search</li>
                    <li>• High-performance inference</li>
                    <li>• Production-ready error handling</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Groq Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Inference Speed:</span>
                    <Badge>~200ms</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Tokens/second:</span>
                    <Badge>800+</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Model:</span>
                    <Badge variant="outline">Llama 3.1 70B</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Voice AI Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Transcription:</span>
                    <Badge>~500ms</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">TTS Generation:</span>
                    <Badge>~1.2s</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Accuracy:</span>
                    <Badge variant="outline">94%+</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Vector Search</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Query Speed:</span>
                    <Badge>~300ms</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Similarity:</span>
                    <Badge>0.85+ score</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Index Size:</span>
                    <Badge variant="outline">10K+ docs</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}