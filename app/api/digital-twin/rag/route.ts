import { NextRequest, NextResponse } from 'next/server';
import { ragService } from '@/lib/digital-twin/rag-service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query, question } = body;
    const userQuery = query || question;

    if (!userQuery || typeof userQuery !== 'string') {
      return NextResponse.json(
        { error: 'Query is required and must be a string' },
        { status: 400 }
      );
    }

    // Process the query using our RAG service
    const response = await ragService.query(userQuery);

    return NextResponse.json({
      answer: response.answer,
      sources: response.sources,
      metadata: response.metadata
    });

  } catch (error) {
    console.error('Digital Twin RAG error:', error);

    return NextResponse.json(
      {
        error: 'Failed to process query',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    return NextResponse.json({
      message: 'Digital Twin RAG API is running',
      version: '1.0.0',
      capabilities: [
        'Professional experience queries',
        'Technical skills assessment',
        'Leadership and project experience',
        'Problem-solving examples'
      ]
    });

  } catch (error) {
    console.error('Error fetching Digital Twin info:', error);

    return NextResponse.json(
      {
        error: 'Failed to fetch system information',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}