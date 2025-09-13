'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, TrendingUp, Users, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<'founder' | 'investor' | null>(null);

  const handleLogin = (role: 'founder' | 'investor') => {
    login(role);
    router.push(`/${role}`);
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-12 w-12 rounded-lg gradient-primary flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-bold">PitchSense</h1>
          </div>
          <p className="text-xl text-muted-foreground mb-2">
            AI-Powered Pitch Deck Analysis
          </p>
          <p className="text-muted-foreground">
            Transform your pitch deck with intelligent insights and recommendations
          </p>
        </div>

        {/* Role Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card 
            className={`shadow-card cursor-pointer transition-all duration-200 ${
              selectedRole === 'founder' ? 'ring-2 ring-primary' : 'hover:shadow-lg'
            }`}
            onClick={() => setSelectedRole('founder')}
          >
            <CardHeader className="text-center">
              <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mx-auto mb-4">
                <Building2 className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">Founder</CardTitle>
              <CardDescription className="text-base">
                Upload and analyze your pitch deck with AI-powered insights
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">AI Analysis</Badge>
                  <span className="text-sm text-muted-foreground">Get detailed feedback</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Performance Metrics</Badge>
                  <span className="text-sm text-muted-foreground">Track improvement</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Export Reports</Badge>
                  <span className="text-sm text-muted-foreground">Share insights</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className={`shadow-card cursor-pointer transition-all duration-200 ${
              selectedRole === 'investor' ? 'ring-2 ring-primary' : 'hover:shadow-lg'
            }`}
            onClick={() => setSelectedRole('investor')}
          >
            <CardHeader className="text-center">
              <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-success/20 to-success/10 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-success" />
              </div>
              <CardTitle className="text-2xl">Investor</CardTitle>
              <CardDescription className="text-base">
                Discover and evaluate startups with AI-powered analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Startup Discovery</Badge>
                  <span className="text-sm text-muted-foreground">Find opportunities</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Portfolio Tracking</Badge>
                  <span className="text-sm text-muted-foreground">Monitor investments</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">AI Insights</Badge>
                  <span className="text-sm text-muted-foreground">Data-driven decisions</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Login Button */}
        {selectedRole && (
          <div className="text-center">
            <Button 
              size="lg" 
              className="px-8 py-3 text-lg"
              onClick={() => handleLogin(selectedRole)}
            >
              Continue as {selectedRole === 'founder' ? 'Founder' : 'Investor'}
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        )}

        {/* Demo Info */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            This is a demo application. Choose your role to explore the platform.
          </p>
        </div>
      </div>
    </div>
  );
}
