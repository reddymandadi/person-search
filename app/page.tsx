import UserSearch from './components/user-search';
import { TechnicalOverview } from './components/technical-overview';
import { UserDialog } from './components/user-dialog';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Award, 
  Calendar, 
  Users, 
  Target, 
  BookOpen, 
  Github,
  TrendingUp,
  Presentation,
  Star,
  ArrowRight
} from 'lucide-react';

export default async function Home({ searchParams }: { searchParams: Promise<{ userId?: string }> }) {
  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      {/* Week 10 Final Showcase Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Award className="h-16 w-16" />
          </div>
          <h1 className="text-4xl font-bold">Week 10: Final Showcase Portfolio</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Complete AI Agent Developer journey showcase with industry-ready presentation materials, 
            career planning, and professional launch preparation.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <Link href="/presentation">
                <Presentation className="h-5 w-5 mr-2" />
                View Final Presentation
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Link href="/journey">
                <Star className="h-5 w-5 mr-2" />
                Explore Journey
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Week 10 Portfolio Overview */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-center">Professional Launch Portfolio</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Presentation className="h-5 w-5 text-blue-600" />
                Industry Presentation
              </CardTitle>
              <CardDescription>
                20-minute technical showcase with comprehensive project portfolio
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Completion</span>
                  <Badge variant="default">100%</Badge>
                </div>
                <Button asChild className="w-full">
                  <Link href="/presentation">
                    View Presentation
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                Learning Journey
              </CardTitle>
              <CardDescription>
                Complete 10-week progression with skill development tracking
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Weeks Documented</span>
                  <Badge variant="default">10/10</Badge>
                </div>
                <Button asChild className="w-full" variant="outline">
                  <Link href="/journey">
                    View Journey
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-purple-600" />
                Career Roadmap
              </CardTitle>
              <CardDescription>
                Strategic 6-month and 1-year professional development plan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Goals Defined</span>
                  <Badge variant="default">24</Badge>
                </div>
                <Button asChild className="w-full" variant="outline">
                  <Link href="/career-plan">
                    View Roadmap
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-orange-600" />
                Professional Network
              </CardTitle>
              <CardDescription>
                Industry connections, mentors, and community relationships
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Connections</span>
                  <Badge variant="default">127</Badge>
                </div>
                <Button asChild className="w-full" variant="outline">
                  <Link href="/network">
                    View Network
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Github className="h-5 w-5 text-gray-600" />
                Open Source Plan
              </CardTitle>
              <CardDescription>
                Community contribution strategy and project roadmap
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Projects</span>
                  <Badge variant="default">3 Active</Badge>
                </div>
                <Button asChild className="w-full" variant="outline">
                  <Link href="/open-source">
                    View Plan
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-red-600" />
                Learning Commitment
              </CardTitle>
              <CardDescription>
                Formal commitment to continued professional development
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Hours/Week</span>
                  <Badge variant="default">15+</Badge>
                </div>
                <Button asChild className="w-full" variant="outline">
                  <Link href="/continued-learning">
                    View Commitment
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Original User Search Section */}
      <div className="border-t pt-12">
        <h2 className="text-3xl font-bold mb-8">User Search System</h2>
        <UserSearch searchParams={searchParams} />
        <UserDialog />
        <TechnicalOverview />
      </div>
    </div>
  );
}
