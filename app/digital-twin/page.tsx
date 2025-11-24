'use client'

import QueryInterface from '@/app/components/query-interface'

export default function DigitalTwinPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto p-6">
        <div className="text-center space-y-2 mb-8">
          <h1 className="text-4xl font-bold">AI Professional Assistant</h1>
          <p className="text-lg text-muted-foreground">
            Powered by Digital Twin RAG Technology - Ask me anything about professional experience
          </p>
        </div>
        <QueryInterface />
      </div>
    </main>
  );
}