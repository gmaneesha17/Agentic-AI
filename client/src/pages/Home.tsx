import Hero from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Filter, GitCompare, Target } from "lucide-react";

interface HomeProps {
  onGetStarted: () => void;
}

export default function Home({ onGetStarted }: HomeProps) {
  return (
    <div className="min-h-screen">
      <Hero onGetStarted={onGetStarted} />
      
      <section className="py-16 px-4 md:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get personalized college recommendations in three simple steps
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>1. Share Your Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Enter your academic scores, entrance exam results, and preferences to help us understand your goals.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>2. Get Matched</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Our system analyzes 500+ colleges to find the best matches based on your eligibility and preferences.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <GitCompare className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>3. Compare & Apply</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Compare colleges side-by-side, explore details, and make informed decisions about your future.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-16 px-4 md:px-6 bg-primary/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular Searches</h2>
            <p className="text-lg text-muted-foreground">
              Explore colleges by category
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3 justify-center max-w-4xl mx-auto">
            {['IIT Colleges', 'NIT Colleges', 'Medical Colleges', 'Engineering Colleges', 
              'Colleges in Delhi', 'Colleges in Mumbai', 'Low Fees Colleges', 'Top Ranked Colleges'].map((tag) => (
              <Button 
                key={tag} 
                variant="outline"
                className="hover-elevate"
                onClick={onGetStarted}
              >
                {tag}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 md:px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to Find Your Perfect College?
        </h2>
        <p className="text-lg text-muted-foreground mb-8">
          Join thousands of students who have found their dream college through our platform.
        </p>
        <Button 
          size="lg"
          onClick={onGetStarted}
          data-testid="button-cta-bottom"
        >
          Start Your Journey Today
        </Button>
      </section>
    </div>
  );
}
