import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { INDIAN_STATES } from "@shared/collegeData";
import { CourseType, StudentProfile } from "@shared/schema";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface StudentProfileFormProps {
  onSubmit: (profile: StudentProfile) => void;
}

export default function StudentProfileForm({ onSubmit }: StudentProfileFormProps) {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<StudentProfile>({
    academicDetails: {
      percentage: 0,
    },
    preferences: {
      states: [],
      courseTypes: [],
      maxBudget: 500000,
    },
    extracurriculars: [],
  });

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onSubmit(profile);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const courses: CourseType[] = ['Engineering', 'Medical', 'Management', 'Science', 'Arts'];

  const toggleCourse = (course: CourseType) => {
    setProfile({
      ...profile,
      preferences: {
        ...profile.preferences,
        courseTypes: profile.preferences.courseTypes.includes(course)
          ? profile.preferences.courseTypes.filter(c => c !== course)
          : [...profile.preferences.courseTypes, course]
      }
    });
  };

  const toggleState = (state: string) => {
    setProfile({
      ...profile,
      preferences: {
        ...profile.preferences,
        states: profile.preferences.states.includes(state)
          ? profile.preferences.states.filter(s => s !== state)
          : [...profile.preferences.states, state]
      }
    });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold">Student Profile</h2>
          <span className="text-sm text-muted-foreground">
            Step {step} of {totalSteps}
          </span>
        </div>
        <Progress value={progress} className="h-2" data-testid="progress-profile" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {step === 1 && "Academic Details"}
            {step === 2 && "Preferences"}
            {step === 3 && "Additional Information"}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="percentage">Academic Percentage *</Label>
                <Input
                  id="percentage"
                  type="number"
                  placeholder="85.5"
                  value={profile.academicDetails.percentage || ''}
                  onChange={(e) => setProfile({
                    ...profile,
                    academicDetails: { 
                      ...profile.academicDetails, 
                      percentage: parseFloat(e.target.value) || 0 
                    }
                  })}
                  data-testid="input-percentage"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="jee">JEE Main Percentile</Label>
                  <Input
                    id="jee"
                    type="number"
                    placeholder="95.5"
                    value={profile.academicDetails.jeeScore || ''}
                    onChange={(e) => setProfile({
                      ...profile,
                      academicDetails: { 
                        ...profile.academicDetails, 
                        jeeScore: parseFloat(e.target.value) || undefined 
                      }
                    })}
                    data-testid="input-jee"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="neet">NEET Score</Label>
                  <Input
                    id="neet"
                    type="number"
                    placeholder="650"
                    value={profile.academicDetails.neetScore || ''}
                    onChange={(e) => setProfile({
                      ...profile,
                      academicDetails: { 
                        ...profile.academicDetails, 
                        neetScore: parseFloat(e.target.value) || undefined 
                      }
                    })}
                    data-testid="input-neet"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sat">SAT Score</Label>
                  <Input
                    id="sat"
                    type="number"
                    placeholder="1450"
                    value={profile.academicDetails.satScore || ''}
                    onChange={(e) => setProfile({
                      ...profile,
                      academicDetails: { 
                        ...profile.academicDetails, 
                        satScore: parseFloat(e.target.value) || undefined 
                      }
                    })}
                    data-testid="input-sat"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="eamcet">EAMCET Rank</Label>
                  <Input
                    id="eamcet"
                    type="number"
                    placeholder="5000"
                    value={profile.academicDetails.eamcetRank || ''}
                    onChange={(e) => setProfile({
                      ...profile,
                      academicDetails: { 
                        ...profile.academicDetails, 
                        eamcetRank: parseFloat(e.target.value) || undefined 
                      }
                    })}
                    data-testid="input-eamcet"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <Label>Preferred Course Types *</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {courses.map((course) => (
                    <div key={course} className="flex items-center gap-2">
                      <Checkbox
                        id={`course-${course}`}
                        checked={profile.preferences.courseTypes.includes(course)}
                        onCheckedChange={() => toggleCourse(course)}
                        data-testid={`checkbox-pref-course-${course.toLowerCase()}`}
                      />
                      <Label htmlFor={`course-${course}`} className="cursor-pointer">
                        {course}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label>Preferred States</Label>
                <div className="grid grid-cols-2 gap-3 max-h-48 overflow-y-auto p-2 border rounded-md">
                  {INDIAN_STATES.map((state) => (
                    <div key={state} className="flex items-center gap-2">
                      <Checkbox
                        id={`pref-state-${state}`}
                        checked={profile.preferences.states.includes(state)}
                        onCheckedChange={() => toggleState(state)}
                        data-testid={`checkbox-pref-state-${state.toLowerCase().replace(/\s+/g, '-')}`}
                      />
                      <Label htmlFor={`pref-state-${state}`} className="text-sm cursor-pointer">
                        {state}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="budget">Maximum Annual Budget (₹)</Label>
                <Input
                  id="budget"
                  type="number"
                  placeholder="500000"
                  value={profile.preferences.maxBudget}
                  onChange={(e) => setProfile({
                    ...profile,
                    preferences: { 
                      ...profile.preferences, 
                      maxBudget: parseFloat(e.target.value) || 500000 
                    }
                  })}
                  data-testid="input-budget"
                />
                <p className="text-sm text-muted-foreground">
                  ₹{(profile.preferences.maxBudget / 100000).toFixed(1)} Lakhs per year
                </p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="extracurricular">Extracurricular Activities (Optional)</Label>
                <Input
                  id="extracurricular"
                  placeholder="Sports, Music, Debate, etc."
                  value={profile.extracurriculars.join(', ')}
                  onChange={(e) => setProfile({
                    ...profile,
                    extracurriculars: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                  })}
                  data-testid="input-extracurricular"
                />
                <p className="text-sm text-muted-foreground">
                  Separate multiple activities with commas
                </p>
              </div>

              <div className="p-4 bg-muted rounded-md space-y-2">
                <h4 className="font-semibold">Profile Summary</h4>
                <div className="text-sm space-y-1">
                  <p>Academic Percentage: {profile.academicDetails.percentage}%</p>
                  {profile.academicDetails.jeeScore && <p>JEE Percentile: {profile.academicDetails.jeeScore}</p>}
                  {profile.academicDetails.neetScore && <p>NEET Score: {profile.academicDetails.neetScore}</p>}
                  <p>Course Types: {profile.preferences.courseTypes.join(', ') || 'None selected'}</p>
                  <p>Budget: ₹{(profile.preferences.maxBudget / 100000).toFixed(1)}L/year</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2 justify-between pt-6">
            {step > 1 && (
              <Button 
                variant="outline"
                onClick={handleBack}
                data-testid="button-back"
              >
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back
              </Button>
            )}
            
            <Button 
              onClick={handleNext}
              className={step === 1 ? 'w-full' : 'ml-auto'}
              data-testid={step === totalSteps ? "button-submit-profile" : "button-next"}
            >
              {step === totalSteps ? 'Get Recommendations' : 'Next'}
              {step < totalSteps && <ArrowRight className="ml-2 w-4 h-4" />}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
