import { useState } from 'react';
import FiltersSidebar, { FilterState } from '../FiltersSidebar';

export default function FiltersSidebarExample() {
  const [filters, setFilters] = useState<FilterState>({
    states: ['Maharashtra'],
    tiers: ['IIT'],
    courses: ['Engineering'],
    exams: ['JEE Advanced'],
    feesRange: [0, 500000],
    cutoffRange: [50, 100]
  });

  return (
    <div className="p-4 max-w-sm">
      <FiltersSidebar
        filters={filters}
        onFiltersChange={setFilters}
        onClearAll={() => setFilters({
          states: [],
          tiers: [],
          courses: [],
          exams: [],
          feesRange: [0, 500000],
          cutoffRange: [50, 100]
        })}
      />
    </div>
  );
}
