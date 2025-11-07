import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { CollegeRecommendation } from "@shared/schema";
import TierBadge from "./TierBadge";
import FitBadge from "./FitBadge";
import { MapPin, IndianRupee, TrendingUp, Award } from "lucide-react";

interface CollegeCardProps {
  college: CollegeRecommendation;
  onViewDetails: (id: string) => void;
  onToggleCompare: (id: string, checked: boolean) => void;
  isComparing?: boolean;
}

export default function CollegeCard({ 
  college, 
  onViewDetails, 
  onToggleCompare,
  isComparing = false 
}: CollegeCardProps) {
  return (
    <Card className="hover-elevate overflow-visible" data-testid={`card-college-${college.id}`}>
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-2 leading-tight">{college.name}</h3>
          <div className="flex flex-wrap gap-2">
            <TierBadge tier={college.tier} />
            {college.fitLevel && <FitBadge fitLevel={college.fitLevel} />}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>{college.city}, {college.state}</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground uppercase tracking-wide">Fees/Year</div>
            <div className="flex items-center gap-1 font-semibold">
              <IndianRupee className="w-4 h-4" />
              <span>{(college.feesPerYear / 100000).toFixed(1)}L</span>
            </div>
          </div>
          
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground uppercase tracking-wide">Cutoff</div>
            <div className="font-semibold">{college.cutoffScore}%</div>
          </div>
          
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground uppercase tracking-wide">Placement</div>
            <div className="flex items-center gap-1 font-semibold">
              <TrendingUp className="w-4 h-4" />
              <span>{college.placementRate}%</span>
            </div>
          </div>
          
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground uppercase tracking-wide">Ranking</div>
            <div className="flex items-center gap-1 font-semibold">
              <Award className="w-4 h-4" />
              <span>#{college.ranking}</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1">
          {college.courses.slice(0, 3).map((course) => (
            <span 
              key={course}
              className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground"
            >
              {course}
            </span>
          ))}
        </div>
      </CardContent>
      
      <CardFooter className="flex flex-wrap gap-2 justify-between pt-4">
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => onViewDetails(college.id)}
          data-testid={`button-view-${college.id}`}
        >
          View Details
        </Button>
        
        <div className="flex items-center gap-2">
          <Checkbox 
            id={`compare-${college.id}`}
            checked={isComparing}
            onCheckedChange={(checked) => onToggleCompare(college.id, checked as boolean)}
            data-testid={`checkbox-compare-${college.id}`}
          />
          <label 
            htmlFor={`compare-${college.id}`}
            className="text-sm cursor-pointer"
          >
            Compare
          </label>
        </div>
      </CardFooter>
    </Card>
  );
}
