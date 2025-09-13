'use client';

import { useParams, useRouter } from 'next/navigation';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Building2, 
  Users, 
  TrendingUp, 
  Calendar, 
  MapPin, 
  DollarSign, 
  AlertTriangle,
  ArrowLeft,
  Star,
  ExternalLink
} from 'lucide-react';
import { mockStartups } from '@/lib/mock-data';
import { useAuth } from '@/context/AuthContext';

export default function StartupDetail() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  
  const startup = mockStartups.find(s => s.id === params.id);

  if (!startup) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Startup not found</h1>
          <Button onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'Seed': return 'bg-warning/10 text-warning border-warning/20';
      case 'Series A': return 'bg-primary/10 text-primary border-primary/20';
      case 'Series B': return 'bg-success/10 text-success border-success/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getRiskColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-destructive';
      case 'medium': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen w-full flex">
        <AppSidebar />
        
        <main className="flex-1 gradient-bg">
          <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-14 items-center gap-4 px-6">
              <SidebarTrigger />
              <Button variant="ghost" size="sm" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <Separator orientation="vertical" className="h-6" />
              <h1 className="text-xl font-semibold">{startup.name}</h1>
            </div>
          </header>

          <div className="p-6 space-y-6">
            {/* Company Header */}
            <Card className="shadow-card">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                      <Building2 className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">{startup.name}</CardTitle>
                      <CardDescription className="text-base">
                        {startup.industry} • Founded {startup.foundedYear}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge className={getStageColor(startup.stage)}>
                    {startup.stage}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {startup.description}
                </p>
              </CardContent>
            </Card>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <h3 className="font-medium">Team Size</h3>
                  </div>
                  <p className="text-2xl font-bold mt-2">{startup.team.length}</p>
                  <p className="text-sm text-muted-foreground">Members</p>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-success" />
                    <h3 className="font-medium">Revenue</h3>
                  </div>
                  <p className="text-2xl font-bold mt-2">{startup.traction.revenue}</p>
                  <p className="text-sm text-muted-foreground">ARR</p>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-warning" />
                    <h3 className="font-medium">Users</h3>
                  </div>
                  <p className="text-2xl font-bold mt-2">{startup.traction.users}</p>
                  <p className="text-sm text-muted-foreground">Active</p>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-muted-foreground" />
                    <h3 className="font-medium">Valuation</h3>
                  </div>
                  <p className="text-2xl font-bold mt-2">{startup.financials.valuation}</p>
                  <p className="text-sm text-muted-foreground">Current</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Team */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Team
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {startup.team.map((member) => (
                      <div key={member.id} className="flex items-start gap-3">
                        <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center">
                          <Users className="h-5 w-5 text-accent-foreground" />
                        </div>
                        <div>
                          <h4 className="font-medium">{member.name}</h4>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                          <p className="text-xs text-muted-foreground mt-1">{member.experience}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Product */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Product
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{startup.product.description}</p>
                  
                  <div>
                    <h4 className="font-medium mb-2">Key Features</h4>
                    <div className="flex flex-wrap gap-2">
                      {startup.product.features.map((feature, index) => (
                        <Badge key={index} variant="outline">{feature}</Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Market Size</h4>
                    <p className="text-sm text-muted-foreground">{startup.product.marketSize}</p>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Competitive Advantage</h4>
                    <p className="text-sm text-muted-foreground">{startup.product.competitiveAdvantage}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Financials */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Financial Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium">Current Runway</h4>
                      <p className="text-2xl font-bold text-primary">{startup.financials.currentRunway}</p>
                    </div>
                    <div>
                      <h4 className="font-medium">Burn Rate</h4>
                      <p className="text-lg">{startup.financials.burnRate}</p>
                    </div>
                    <div>
                      <h4 className="font-medium">Seeking</h4>
                      <p className="text-lg font-semibold">{startup.financials.seeking}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-3">Previous Rounds</h4>
                    <div className="space-y-3">
                      {startup.financials.previousRounds.map((round, index) => (
                        <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{round.round}</p>
                            <p className="text-sm text-muted-foreground">{round.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">{round.amount}</p>
                            <p className="text-xs text-muted-foreground">
                              {round.investors.join(', ')}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Risks */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Risk Assessment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {startup.risks.map((risk, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 border rounded-lg">
                      <AlertTriangle className={`h-5 w-5 mt-0.5 ${getRiskColor(risk.severity)}`} />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{risk.title}</h4>
                          <Badge variant="outline" className={getRiskColor(risk.severity)}>
                            {risk.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{risk.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-end">
              <Button variant="outline">
                <ExternalLink className="h-4 w-4 mr-2" />
                View Pitch Deck
              </Button>
              <Button>
                <Star className="h-4 w-4 mr-2" />
                Add to Portfolio
              </Button>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
