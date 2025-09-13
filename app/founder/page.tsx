'use client';

import { useState } from 'react';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Upload, FileText, BarChart3, Download, Eye } from 'lucide-react';
import { mockPitchDecks } from '@/lib/mock-data';
import { useAuth } from '@/context/AuthContext';

export default function FounderDashboard() {
  const { user } = useAuth();
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    // Mock file upload
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // In a real app, handle file upload here
      console.log('File dropped:', e.dataTransfer.files[0]);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-success text-success-foreground';
      case 'analyzing': return 'bg-warning text-warning-foreground';
      case 'failed': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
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
              <h1 className="text-xl font-semibold">Welcome back, {user?.name}</h1>
            </div>
          </header>

          <div className="p-6 space-y-6">
            {/* Upload Section */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Upload Pitch Deck
                </CardTitle>
                <CardDescription>
                  Upload your pitch deck for AI-powered analysis and insights
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center card-hover cursor-pointer transition-all duration-200 ${
                    dragActive ? 'border-primary bg-accent' : 'border-muted-foreground/25'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById('file-input')?.click()}
                >
                  <input
                    id="file-input"
                    type="file"
                    className="hidden"
                    accept=".pdf,.ppt,.pptx,.jpg,.png"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        console.log('File selected:', e.target.files[0]);
                      }
                    }}
                  />
                  <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">
                    Drag and drop your pitch deck here
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Supports PDF, PowerPoint, and image files up to 50MB
                  </p>
                  <Button>Choose File</Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Uploads */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Recent Uploads
                </CardTitle>
                <CardDescription>
                  Track the analysis progress of your uploaded decks
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockPitchDecks.map((deck) => (
                    <div 
                      key={deck.id}
                      className="flex items-center justify-between p-4 border rounded-lg card-hover"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center">
                          <FileText className="h-5 w-5 text-accent-foreground" />
                        </div>
                        <div>
                          <h4 className="font-medium">{deck.fileName}</h4>
                          <p className="text-sm text-muted-foreground">
                            Uploaded {new Date(deck.uploadDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <Badge className={getStatusColor(deck.status)}>
                            {deck.status}
                          </Badge>
                          {deck.status === 'analyzing' && (
                            <Progress value={65} className="w-24 mt-1" />
                          )}
                          {deck.confidence > 0 && (
                            <p className="text-xs text-muted-foreground mt-1">
                              {deck.confidence}% confidence
                            </p>
                          )}
                        </div>

                        <div className="flex gap-2">
                          {deck.status === 'completed' && (
                            <>
                              <Button size="sm" variant="outline">
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>
                              <Button size="sm" variant="outline">
                                <Download className="h-4 w-4 mr-1" />
                                Export
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    <h3 className="font-medium">Total Uploads</h3>
                  </div>
                  <p className="text-2xl font-bold mt-2">3</p>
                  <p className="text-sm text-muted-foreground">Pitch decks analyzed</p>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-success" />
                    <h3 className="font-medium">Avg. Score</h3>
                  </div>
                  <p className="text-2xl font-bold mt-2">89%</p>
                  <p className="text-sm text-muted-foreground">AI confidence rating</p>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <Download className="h-5 w-5 text-warning" />
                    <h3 className="font-medium">Exports</h3>
                  </div>
                  <p className="text-2xl font-bold mt-2">12</p>
                  <p className="text-sm text-muted-foreground">Reports downloaded</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
