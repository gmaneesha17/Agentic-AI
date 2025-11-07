import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { INDIAN_STATES } from "@shared/collegeData";
import { CollegeTier, CourseType, EntranceExam } from "@shared/schema";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface FilterState {
  states: string[];
  tiers: CollegeTier[];
  courses: CourseType[];
  exams: EntranceExam[];
  feesRange: [number, number];
  cutoffRange: [number, number];
}

interface FiltersSidebarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onClearAll: () => void;
}

export default function FiltersSidebar({ 
  filters, 
  onFiltersChange, 
  onClearAll 
}: FiltersSidebarProps) {
  const tiers: CollegeTier[] = ['IIT', 'NIT', 'IIIT', 'State', 'Private'];
  const courses: CourseType[] = ['Engineering', 'Medical', 'Management', 'Science', 'Arts'];
  const exams: EntranceExam[] = ['JEE Main', 'JEE Advanced', 'NEET', 'SAT', 'EAMCET', 'COMEDK', 'BITSAT'];

  const toggleArrayFilter = <T,>(array: T[], item: T): T[] => {
    return array.includes(item) 
      ? array.filter(i => i !== item)
      : [...array, item];
  };

  return (
    <Card className="p-4 h-fit">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Filters</h3>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={onClearAll}
          data-testid="button-clear-filters"
        >
          Clear All
        </Button>
      </div>
      
      <Separator className="mb-4" />
      
      <Accordion type="multiple" defaultValue={['states', 'tiers', 'courses']} className="space-y-2">
        <AccordionItem value="states">
          <AccordionTrigger className="text-sm font-medium">
            States ({filters.states.length})
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 max-h-48 overflow-y-auto">
              {INDIAN_STATES.map((state) => (
                <div key={state} className="flex items-center gap-2">
                  <Checkbox
                    id={`state-${state}`}
                    checked={filters.states.includes(state)}
                    onCheckedChange={() => 
                      onFiltersChange({
                        ...filters,
                        states: toggleArrayFilter(filters.states, state)
                      })
                    }
                    data-testid={`checkbox-state-${state.toLowerCase().replace(/\s+/g, '-')}`}
                  />
                  <Label htmlFor={`state-${state}`} className="text-sm cursor-pointer">
                    {state}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="tiers">
          <AccordionTrigger className="text-sm font-medium">
            College Tier ({filters.tiers.length})
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {tiers.map((tier) => (
                <div key={tier} className="flex items-center gap-2">
                  <Checkbox
                    id={`tier-${tier}`}
                    checked={filters.tiers.includes(tier)}
                    onCheckedChange={() => 
                      onFiltersChange({
                        ...filters,
                        tiers: toggleArrayFilter(filters.tiers, tier)
                      })
                    }
                    data-testid={`checkbox-tier-${tier.toLowerCase()}`}
                  />
                  <Label htmlFor={`tier-${tier}`} className="text-sm cursor-pointer">
                    {tier}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="courses">
          <AccordionTrigger className="text-sm font-medium">
            Course Type ({filters.courses.length})
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {courses.map((course) => (
                <div key={course} className="flex items-center gap-2">
                  <Checkbox
                    id={`course-${course}`}
                    checked={filters.courses.includes(course)}
                    onCheckedChange={() => 
                      onFiltersChange({
                        ...filters,
                        courses: toggleArrayFilter(filters.courses, course)
                      })
                    }
                    data-testid={`checkbox-course-${course.toLowerCase()}`}
                  />
                  <Label htmlFor={`course-${course}`} className="text-sm cursor-pointer">
                    {course}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="exams">
          <AccordionTrigger className="text-sm font-medium">
            Entrance Exams ({filters.exams.length})
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {exams.map((exam) => (
                <div key={exam} className="flex items-center gap-2">
                  <Checkbox
                    id={`exam-${exam}`}
                    checked={filters.exams.includes(exam)}
                    onCheckedChange={() => 
                      onFiltersChange({
                        ...filters,
                        exams: toggleArrayFilter(filters.exams, exam)
                      })
                    }
                    data-testid={`checkbox-exam-${exam.toLowerCase().replace(/\s+/g, '-')}`}
                  />
                  <Label htmlFor={`exam-${exam}`} className="text-sm cursor-pointer">
                    {exam}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="fees">
          <AccordionTrigger className="text-sm font-medium">
            Annual Fees
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              <Slider
                min={0}
                max={500000}
                step={10000}
                value={filters.feesRange}
                onValueChange={(value) => 
                  onFiltersChange({
                    ...filters,
                    feesRange: value as [number, number]
                  })
                }
                data-testid="slider-fees"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>₹{(filters.feesRange[0] / 100000).toFixed(1)}L</span>
                <span>₹{(filters.feesRange[1] / 100000).toFixed(1)}L</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="cutoff">
          <AccordionTrigger className="text-sm font-medium">
            Cutoff Score
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              <Slider
                min={50}
                max={100}
                step={5}
                value={filters.cutoffRange}
                onValueChange={(value) => 
                  onFiltersChange({
                    ...filters,
                    cutoffRange: value as [number, number]
                  })
                }
                data-testid="slider-cutoff"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{filters.cutoffRange[0]}%</span>
                <span>{filters.cutoffRange[1]}%</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}
