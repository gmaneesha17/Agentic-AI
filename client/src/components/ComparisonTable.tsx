import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { College } from "@shared/schema";
import { X, MapPin, IndianRupee, TrendingUp, Award, Calendar } from "lucide-react";
import TierBadge from "./TierBadge";

interface ComparisonTableProps {
  colleges: College[];
  onRemove: (id: string) => void;
  onClose: () => void;
}

export default function ComparisonTable({ colleges, onRemove, onClose }: ComparisonTableProps) {
  if (colleges.length === 0) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 overflow-auto">
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
            <CardTitle>College Comparison ({colleges.length})</CardTitle>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={onClose}
              data-testid="button-close-comparison"
            >
              <X className="w-5 h-5" />
            </Button>
          </CardHeader>
          
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-4 border-b font-semibold">Attribute</th>
                    {colleges.map((college) => (
                      <th key={college.id} className="p-4 border-b min-w-[200px]">
                        <div className="space-y-2">
                          <div className="font-semibold text-left">{college.name}</div>
                          <TierBadge tier={college.tier} />
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onRemove(college.id)}
                            data-testid={`button-remove-${college.id}`}
                          >
                            Remove
                          </Button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-4 border-b font-medium flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Location
                    </td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-4 border-b text-left">
                        {college.city}, {college.state}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-4 border-b font-medium flex items-center gap-2">
                      <IndianRupee className="w-4 h-4" />
                      Annual Fees
                    </td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-4 border-b text-left">
                        ₹{(college.feesPerYear / 100000).toFixed(1)}L
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-4 border-b font-medium">Cutoff Score</td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-4 border-b text-left">
                        {college.cutoffScore}%
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-4 border-b font-medium flex items-center gap-2">
                      <Award className="w-4 h-4" />
                      Ranking
                    </td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-4 border-b text-left">
                        #{college.ranking}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-4 border-b font-medium flex items-center gap-2">
                      <TrendingUp className="w-4 h-4" />
                      Placement Rate
                    </td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-4 border-b text-left">
                        {college.placementRate}%
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-4 border-b font-medium">Avg Package</td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-4 border-b text-left">
                        ₹{(college.averagePackage / 100000).toFixed(1)}L
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-4 border-b font-medium flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Established
                    </td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-4 border-b text-left">
                        {college.established}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-4 border-b font-medium">Courses</td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-4 border-b text-left">
                        <div className="space-y-1">
                          {college.courses.map((course) => (
                            <div key={course} className="text-sm">{course}</div>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-4 border-b font-medium">Entrance Exams</td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-4 border-b text-left">
                        <div className="space-y-1">
                          {college.entranceExams.map((exam) => (
                            <div key={exam} className="text-sm">{exam}</div>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-4 font-medium">Facilities</td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-4 text-left">
                        <div className="space-y-1">
                          {college.facilities.slice(0, 5).map((facility) => (
                            <div key={facility} className="text-sm">• {facility}</div>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
