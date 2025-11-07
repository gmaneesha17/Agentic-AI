import { useState, useMemo } from "react";
import { StudentProfile, CollegeRecommendation } from "@shared/schema";
import { INDIAN_COLLEGES } from "@shared/collegeData";
import { getRecommendations, filterColleges } from "@/lib/matchingAlgorithm";
import FiltersSidebar, { FilterState } from "@/components/FiltersSidebar";
import CollegeCard from "@/components/CollegeCard";
import ComparisonTable from "@/components/ComparisonTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal } from "lucide-react";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface RecommendationsProps {
  profile: StudentProfile;
  onViewDetails: (collegeId: string) => void;
}

export default function Recommendations({ profile, onViewDetails }: RecommendationsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("fitScore");
  const [showFilters, setShowFilters] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  
  const [filters, setFilters] = useState<FilterState>({
    states: [],
    tiers: [],
    courses: [],
    exams: [],
    feesRange: [0, 500000],
    cutoffRange: [50, 100],
  });

  // Get initial recommendations based on profile
  const baseRecommendations = useMemo(() => {
    return getRecommendations(INDIAN_COLLEGES, profile);
  }, [profile]);

  // Apply filters and search
  const filteredRecommendations = useMemo(() => {
    let results = filterColleges(baseRecommendations, filters);
    
    // Apply search
    if (searchQuery) {
      results = results.filter((college) =>
        college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        college.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        college.state.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Apply sorting
    results.sort((a, b) => {
      switch (sortBy) {
        case 'fitScore':
          return b.fitScore - a.fitScore;
        case 'ranking':
          return a.ranking - b.ranking;
        case 'fees':
          return a.feesPerYear - b.feesPerYear;
        case 'placement':
          return b.placementRate - a.placementRate;
        default:
          return 0;
      }
    });
    
    return results;
  }, [baseRecommendations, filters, searchQuery, sortBy]);

  const handleToggleCompare = (id: string, checked: boolean) => {
    if (checked) {
      if (compareIds.length < 4) {
        setCompareIds([...compareIds, id]);
      }
    } else {
      setCompareIds(compareIds.filter((cid) => cid !== id));
    }
  };

  const handleClearFilters = () => {
    setFilters({
      states: [],
      tiers: [],
      courses: [],
      exams: [],
      feesRange: [0, 500000],
      cutoffRange: [50, 100],
    });
  };

  const compareColleges = INDIAN_COLLEGES.filter((c) => compareIds.includes(c.id));

  return (
    <div className="min-h-screen">
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1">Your Recommendations</h1>
              <p className="text-sm text-muted-foreground">
                Found {filteredRecommendations.length} colleges matching your profile
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              <div className="relative flex-1 md:flex-initial md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search colleges..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                  data-testid="input-search"
                />
              </div>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]" data-testid="select-sort">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fitScore">Best Fit</SelectItem>
                  <SelectItem value="ranking">Ranking</SelectItem>
                  <SelectItem value="fees">Fees (Low to High)</SelectItem>
                  <SelectItem value="placement">Placement Rate</SelectItem>
                </SelectContent>
              </Select>
              
              <Button
                variant="outline"
                className="md:hidden"
                onClick={() => setShowFilters(!showFilters)}
                data-testid="button-toggle-filters"
              >
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        <div className="flex gap-6">
          {/* Filters Sidebar - Desktop */}
          <aside className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-64 flex-shrink-0`}>
            <div className="sticky top-24">
              <FiltersSidebar
                filters={filters}
                onFiltersChange={setFilters}
                onClearAll={handleClearFilters}
              />
            </div>
          </aside>

          {/* Results Grid */}
          <main className="flex-1 min-w-0">
            {filteredRecommendations.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground mb-4">
                  No colleges match your current filters.
                </p>
                <Button onClick={handleClearFilters} variant="outline">
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredRecommendations.map((college) => (
                  <CollegeCard
                    key={college.id}
                    college={college}
                    onViewDetails={onViewDetails}
                    onToggleCompare={handleToggleCompare}
                    isComparing={compareIds.includes(college.id)}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Comparison Bar */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t p-4 z-20">
          <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-medium">
                {compareIds.length} college{compareIds.length > 1 ? 's' : ''} selected
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCompareIds([])}
                data-testid="button-clear-comparison"
              >
                Clear
              </Button>
            </div>
            
            <Button
              onClick={() => setShowComparison(true)}
              disabled={compareIds.length < 2}
              data-testid="button-compare-now"
            >
              Compare Now
            </Button>
          </div>
        </div>
      )}

      {/* Comparison Modal */}
      {showComparison && (
        <ComparisonTable
          colleges={compareColleges}
          onRemove={(id) => {
            setCompareIds(compareIds.filter((cid) => cid !== id));
            if (compareIds.length <= 2) {
              setShowComparison(false);
            }
          }}
          onClose={() => setShowComparison(false)}
        />
      )}
    </div>
  );
}
