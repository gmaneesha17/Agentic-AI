import { College } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import TierBadge from "@/components/TierBadge";
import { 
  MapPin, 
  IndianRupee, 
  TrendingUp, 
  Award, 
  Calendar,
  GraduationCap,
  Building,
  CheckCircle,
  ArrowLeft
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface CollegeDetailProps {
  college: College;
  onBack: () => void;
}

export default function CollegeDetail({ college, onBack }: CollegeDetailProps) {
  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-6">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="mb-4"
            data-testid="button-back-to-list"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Recommendations
          </Button>
          
          <div className="flex flex-col md:flex-row gap-4 items-start justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">{college.name}</h1>
              <div className="flex flex-wrap gap-2 items-center mb-4">
                <TierBadge tier={college.tier} />
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{college.city}, {college.state}</span>
                </div>
              </div>
            </div>
            
            <Button size="lg" data-testid="button-apply">
              Apply Now
            </Button>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <IndianRupee className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-wide">Annual Fees</span>
                </div>
                <div className="text-2xl font-bold">₹{(college.feesPerYear / 100000).toFixed(1)}L</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Award className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-wide">Ranking</span>
                </div>
                <div className="text-2xl font-bold">#{college.ranking}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-wide">Placement</span>
                </div>
                <div className="text-2xl font-bold">{college.placementRate}%</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <IndianRupee className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-wide">Avg Package</span>
                </div>
                <div className="text-2xl font-bold">₹{(college.averagePackage / 100000).toFixed(1)}L</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
            <TabsTrigger value="courses" data-testid="tab-courses">Courses</TabsTrigger>
            <TabsTrigger value="admissions" data-testid="tab-admissions">Admissions</TabsTrigger>
            <TabsTrigger value="placements" data-testid="tab-placements">Placements</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>About the College</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-muted-foreground mt-1" />
                    <div>
                      <div className="font-medium">Established</div>
                      <div className="text-muted-foreground">{college.established}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Building className="w-5 h-5 text-muted-foreground mt-1" />
                    <div>
                      <div className="font-medium">Location</div>
                      <div className="text-muted-foreground">{college.city}, {college.state}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-muted-foreground mt-1" />
                    <div>
                      <div className="font-medium">Accreditation</div>
                      <div className="text-muted-foreground">{college.accreditation.join(', ')}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-muted-foreground mt-1" />
                    <div>
                      <div className="font-medium">College Type</div>
                      <div className="text-muted-foreground">{college.tier}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Facilities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {college.facilities.map((facility) => (
                    <div key={facility} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-chart-2" />
                      <span>{facility}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="courses" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Available Courses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {college.courses.map((course) => (
                    <div key={course} className="p-4 border rounded-md">
                      <h4 className="font-semibold text-lg mb-2">{course}</h4>
                      <p className="text-sm text-muted-foreground">
                        Premier {course.toLowerCase()} program with state-of-the-art curriculum and industry partnerships.
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="admissions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Admission Requirements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Entrance Exams Accepted</h4>
                  <div className="flex flex-wrap gap-2">
                    {college.entranceExams.map((exam) => (
                      <span key={exam} className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm font-medium">
                        {exam}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Cutoff Score</h4>
                  <p className="text-muted-foreground">
                    Minimum percentile/score required: <span className="font-bold text-foreground">{college.cutoffScore}%</span>
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Minimum Percentage</h4>
                  <p className="text-muted-foreground">
                    12th grade minimum: <span className="font-bold text-foreground">{college.minPercentage}%</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="placements" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Placement Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Placement Rate</h4>
                    <div className="text-3xl font-bold text-chart-2">{college.placementRate}%</div>
                    <p className="text-sm text-muted-foreground mt-1">
                      of students placed in top companies
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Average Package</h4>
                    <div className="text-3xl font-bold">₹{(college.averagePackage / 100000).toFixed(1)}L</div>
                    <p className="text-sm text-muted-foreground mt-1">
                      per annum
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
