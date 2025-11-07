import { useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { StudentProfile } from "@shared/schema";
import { INDIAN_COLLEGES } from "@shared/collegeData";
import ThemeToggle from "@/components/ThemeToggle";
import Home from "@/pages/Home";
import Profile from "@/pages/Profile";
import Recommendations from "@/pages/Recommendations";
import CollegeDetail from "@/pages/CollegeDetail";
import { GraduationCap } from "lucide-react";

type View = 'home' | 'profile' | 'recommendations' | 'detail';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(null);
  const [selectedCollegeId, setSelectedCollegeId] = useState<string | null>(null);

  const handleGetStarted = () => {
    setCurrentView('profile');
  };

  const handleProfileSubmit = (profile: StudentProfile) => {
    setStudentProfile(profile);
    setCurrentView('recommendations');
  };

  const handleViewDetails = (collegeId: string) => {
    setSelectedCollegeId(collegeId);
    setCurrentView('detail');
  };

  const handleBackToRecommendations = () => {
    setCurrentView('recommendations');
    setSelectedCollegeId(null);
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setStudentProfile(null);
    setSelectedCollegeId(null);
  };

  const selectedCollege = selectedCollegeId 
    ? INDIAN_COLLEGES.find(c => c.id === selectedCollegeId) 
    : null;

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          {/* Header */}
          <header className="border-b sticky top-0 bg-background/95 backdrop-blur-sm z-40">
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
              <button 
                onClick={handleBackToHome}
                className="flex items-center gap-2 hover-elevate active-elevate-2 p-2 -ml-2 rounded-md"
                data-testid="button-logo"
              >
                <GraduationCap className="w-8 h-8 text-primary" />
                <div className="flex flex-col items-start">
                  <span className="text-xl font-bold">College Match India</span>
                  <span className="text-xs text-muted-foreground">Find Your Perfect Fit</span>
                </div>
              </button>
              
              <ThemeToggle />
            </div>
          </header>

          {/* Main Content */}
          <main>
            {currentView === 'home' && (
              <Home onGetStarted={handleGetStarted} />
            )}
            
            {currentView === 'profile' && (
              <Profile onSubmit={handleProfileSubmit} />
            )}
            
            {currentView === 'recommendations' && studentProfile && (
              <Recommendations 
                profile={studentProfile} 
                onViewDetails={handleViewDetails}
              />
            )}
            
            {currentView === 'detail' && selectedCollege && (
              <CollegeDetail 
                college={selectedCollege}
                onBack={handleBackToRecommendations}
              />
            )}
          </main>
          
          {/* Footer */}
          <footer className="border-t mt-16 py-8 px-4 md:px-6 bg-muted/30">
            <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
              <p>© 2024 College Match India. All rights reserved.</p>
              <p className="mt-2">Helping students find their perfect college since 2024</p>
            </div>
          </footer>
        </div>
        
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
