'use client';

import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, TrendingUp, DollarSign, Calendar, Users } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function InvestorPortfolio() {
  const { user } = useAuth();

  // Mock portfolio data
  const portfolioData = [
    {
      id: "1",
      name: "EcoTech Solutions",
      industry: "CleanTech",
      stage: "Series A",
      investment: "$2.5M",
      ownership: "8.5%",
      valuation: "$120M",
      status: "Active",
      return: "+340%",
      returnType: "success"
    },
    {
      id: "2",
      name: "MindFlow AI",
      industry: "HealthTech",
      stage: "Seed",
      investment: "$500K",
      ownership: "12%",
      valuation: "$45M",
      status: "Active",
      return: "+890%",
      returnType: "success"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-success/10 text-success border-success/20';
      case 'Exited': return 'bg-primary/10 text-primary border-primary/20';
      case 'Write-off': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getReturnColor = (type: string) => {
    switch (type) {
      case 'success': return 'text-success';
      case 'warning': return 'text-warning';
      case 'destructive': return 'text-destructive';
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
              <h1 className="text-xl font-semibold">My Portfolio</h1>
            </div>
          </header>

          <div className="p-6 space-y-6">
            {/* Portfolio Summary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    <h3 className="font-medium">Total Investments</h3>
                  </div>
                  <p className="text-2xl font-bold mt-2">$3M</p>
                  <p className="text-sm text-muted-foreground">Across 2 companies</p>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-success" />
                    <h3 className="font-medium">Total Return</h3>
                  </div>
                  <p className="text-2xl font-bold mt-2 text-success">+615%</p>
                  <p className="text-sm text-muted-foreground">Average return</p>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-warning" />
                    <h3 className="font-medium">Current Value</h3>
                  </div>
                  <p className="text-2xl font-bold mt-2">$21.4M</p>
                  <p className="text-sm text-muted-foreground">Portfolio value</p>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <h3 className="font-medium">Active Deals</h3>
                  </div>
                  <p className="text-2xl font-bold mt-2">2</p>
                  <p className="text-sm text-muted-foreground">Companies</p>
                </CardContent>
              </Card>
            </div>

            {/* Portfolio Companies */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Portfolio Companies
                </CardTitle>
                <CardDescription>
                  Track your investment performance and company updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {portfolioData.map((company) => (
                    <div 
                      key={company.id}
                      className="flex items-center justify-between p-4 border rounded-lg card-hover"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                          <Building2 className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium text-lg">{company.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {company.industry} • {company.stage}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Investment</p>
                          <p className="font-medium">{company.investment}</p>
                          <p className="text-xs text-muted-foreground">{company.ownership} ownership</p>
                        </div>

                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Current Value</p>
                          <p className="font-medium">{company.valuation}</p>
                          <p className={`text-xs ${getReturnColor(company.returnType)}`}>
                            {company.return} return
                          </p>
                        </div>

                        <div className="text-right">
                          <Badge className={getStatusColor(company.status)}>
                            {company.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
