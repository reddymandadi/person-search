import { professionalProfile } from './professional-data';

interface QueryResponse {
  answer: string;
  sources: string[];
  metadata: {
    relevanceScore: number;
    processingTime: number;
    sourceCount: number;
  };
}

class SimplifiedRAGService {
  
  // Simple text similarity using keyword matching
  private calculateSimilarity(query: string, content: string): number {
    const queryWords = query.toLowerCase().split(/\s+/).filter(word => word.length > 2);
    const contentWords = content.toLowerCase().split(/\s+/);
    
    const matches = queryWords.filter(word => 
      contentWords.some(contentWord => contentWord.includes(word) || word.includes(contentWord))
    );
    
    return matches.length / queryWords.length;
  }

  // Find most relevant entries
  private findRelevantEntries(query: string, topK: number = 3) {
    const scoredEntries = professionalProfile.map(entry => ({
      ...entry,
      similarity: this.calculateSimilarity(query, entry.content + ' ' + entry.metadata.tags.join(' '))
    }));

    return scoredEntries
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, topK)
      .filter(entry => entry.similarity > 0.1); // Minimum relevance threshold
  }

  // Generate response based on context
  private generateResponse(query: string, relevantEntries: any[]): string {
    if (relevantEntries.length === 0) {
      return this.getFallbackResponse(query);
    }

    const queryLower = query.toLowerCase();
    
    // Handle specific types of queries
    if (queryLower.includes('skill') || queryLower.includes('technolog')) {
      return this.generateSkillsResponse(relevantEntries);
    }
    
    if (queryLower.includes('experience') || queryLower.includes('work') || queryLower.includes('project')) {
      return this.generateExperienceResponse(relevantEntries);
    }
    
    if (queryLower.includes('leadership') || queryLower.includes('manage') || queryLower.includes('team')) {
      return this.generateLeadershipResponse(relevantEntries);
    }
    
    if (queryLower.includes('problem') || queryLower.includes('challenge') || queryLower.includes('difficult')) {
      return this.generateProblemSolvingResponse(relevantEntries);
    }
    
    // General response
    return this.generateGeneralResponse(relevantEntries);
  }

  private generateSkillsResponse(entries: any[]): string {
    const skillEntries = entries.filter(e => e.metadata.type === 'skill');
    if (skillEntries.length === 0) {
      return "I have comprehensive technical skills across the full stack, including frontend frameworks like React and Next.js, backend technologies like Node.js and Python, and cloud platforms like AWS. I've used these skills to build scalable applications serving hundreds of thousands of users.";
    }

    const skills = skillEntries.map(e => e.content).join('\n\n');
    return `Here are my key technical skills and expertise:\n\n${skills}\n\nThese skills have been applied across various projects, from building responsive web applications to implementing complex backend systems and cloud infrastructure.`;
  }

  private generateExperienceResponse(entries: any[]): string {
    const expEntries = entries.filter(e => e.metadata.type === 'experience' || e.metadata.type === 'project');
    if (expEntries.length === 0) {
      return "I have over 5 years of experience in full-stack development, working on various projects from e-commerce platforms to AI-powered applications. I've led teams, mentored developers, and delivered solutions that improved performance and reduced costs significantly.";
    }

    const experiences = expEntries.map(e => e.content).join('\n\n');
    return `Here's an overview of my professional experience:\n\n${experiences}\n\nI focus on delivering measurable results, whether it's improving performance, reducing costs, or mentoring team members to achieve their career goals.`;
  }

  private generateLeadershipResponse(entries: any[]): string {
    const leadershipEntries = entries.filter(e => 
      e.metadata.category === 'leadership' || 
      e.content.toLowerCase().includes('lead') || 
      e.content.toLowerCase().includes('mentor')
    );

    if (leadershipEntries.length === 0) {
      return "I have experience leading technical teams and mentoring junior developers. I focus on establishing best practices, conducting code reviews, and helping team members grow in their careers. I believe in leading by example and creating an environment where everyone can contribute their best work.";
    }

    const leadership = leadershipEntries.map(e => e.content).join('\n\n');
    return `My leadership experience includes:\n\n${leadership}\n\nI believe in servant leadership, focusing on enabling my team members to succeed while maintaining high technical standards and delivering quality software.`;
  }

  private generateProblemSolvingResponse(entries: any[]): string {
    const problemEntries = entries.filter(e => 
      e.metadata.category === 'problem-solving' ||
      e.content.toLowerCase().includes('problem') ||
      e.content.toLowerCase().includes('challenge') ||
      e.content.toLowerCase().includes('issue')
    );

    if (problemEntries.length === 0) {
      return "I approach challenging problems systematically, starting with understanding the root cause, analyzing potential solutions, and implementing the most effective fix. For example, I've resolved critical production issues affecting hundreds of thousands of users by implementing performance optimizations and caching strategies.";
    }

    const problems = problemEntries.map(e => e.content).join('\n\n');
    return `Here's how I handle challenging situations:\n\n${problems}\n\nMy approach to problem-solving involves careful analysis, systematic debugging, and implementing sustainable solutions that prevent similar issues in the future.`;
  }

  private generateGeneralResponse(entries: any[]): string {
    const topEntry = entries[0];
    if (topEntry.metadata.type === 'experience') {
      return `${topEntry.content}\n\nI'm passionate about building high-quality software solutions and leading teams to deliver exceptional results. My experience spans full-stack development, cloud architecture, and technical leadership.`;
    }

    const summary = entries.map(e => e.content).slice(0, 2).join('\n\n');
    return `${summary}\n\nI combine technical expertise with strong leadership skills to deliver solutions that have measurable business impact.`;
  }

  private getFallbackResponse(query: string): string {
    return `I'm a senior full-stack software engineer with 5+ years of experience building scalable web applications. I specialize in React, Node.js, Python, and cloud technologies, with a proven track record of leading technical initiatives and mentoring developers.

While I couldn't find specific information related to "${query}", I'd be happy to discuss:
- My technical skills and experience with modern development frameworks
- Leadership and team management experience
- Specific projects I've worked on and their outcomes
- How I approach problem-solving and technical challenges

Please feel free to ask a more specific question about my background, experience, or technical expertise.`;
  }

  async query(question: string): Promise<QueryResponse> {
    const startTime = Date.now();
    
    try {
      // Find relevant entries
      const relevantEntries = this.findRelevantEntries(question, 5);
      
      // Generate response
      const response = this.generateResponse(question, relevantEntries);
      
      // Calculate average relevance score
      const avgScore = relevantEntries.length > 0 
        ? relevantEntries.reduce((sum, entry) => sum + entry.similarity, 0) / relevantEntries.length
        : 0.5;
      
      const processingTime = Date.now() - startTime;
      
      return {
        answer: response,
        sources: relevantEntries.map(entry => entry.content),
        metadata: {
          relevanceScore: Math.max(0.3, avgScore), // Minimum confidence
          processingTime,
          sourceCount: relevantEntries.length
        }
      };
      
    } catch (error) {
      console.error('RAG Query Error:', error);
      
      return {
        answer: this.getFallbackResponse(question),
        sources: [],
        metadata: {
          relevanceScore: 0.5,
          processingTime: Date.now() - startTime,
          sourceCount: 0
        }
      };
    }
  }
}

export const ragService = new SimplifiedRAGService();