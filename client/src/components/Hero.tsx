import { Button } from "@/components/ui/button";
import { ArrowRight, GraduationCap, School, Users } from "lucide-react";

interface HeroProps {
  onGetStarted: () => void;
}

export default function Hero({ onGetStarted }: HeroProps) {
  return (
    <div className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
          <GraduationCap className="w-4 h-4" />
          <span>Your Path to Success Starts Here</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
          Find Your Perfect<br />
          <span className="text-primary">College Match</span> in India
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
          Get personalized college recommendations based on your JEE, NEET, SAT, and EAMCET scores. 
          Explore top IITs, NITs, IIITs, and universities across India.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            size="lg" 
            className="min-w-[200px]"
            onClick={onGetStarted}
            data-testid="button-get-started"
          >
            Start Your Search
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="min-w-[200px]"
            data-testid="button-explore"
          >
            Explore Colleges
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="flex flex-col items-center gap-2 p-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div className="text-2xl font-bold">10,000+</div>
            <div className="text-sm text-muted-foreground">Students Placed</div>
          </div>
          
          <div className="flex flex-col items-center gap-2 p-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <School className="w-6 h-6 text-primary" />
            </div>
            <div className="text-2xl font-bold">500+</div>
            <div className="text-sm text-muted-foreground">Top Colleges</div>
          </div>
          
          <div className="flex flex-col items-center gap-2 p-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <div className="text-2xl font-bold">95%</div>
            <div className="text-sm text-muted-foreground">Success Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
}
