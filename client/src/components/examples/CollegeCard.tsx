import CollegeCard from '../CollegeCard';
import { CollegeRecommendation } from '@shared/schema';

const mockCollege: CollegeRecommendation = {
  id: '1',
  name: 'IIT Bombay',
  tier: 'IIT',
  state: 'Maharashtra',
  city: 'Mumbai',
  courses: ['Engineering', 'Science'],
  entranceExams: ['JEE Advanced'],
  cutoffScore: 95,
  minPercentage: 75,
  feesPerYear: 220000,
  ranking: 1,
  placementRate: 95,
  averagePackage: 2100000,
  facilities: ['Library', 'Hostel', 'Sports Complex'],
  accreditation: ['NAAC A++', 'NBA'],
  established: 1958,
  fitLevel: 'Safe',
  fitScore: 92,
  eligibilityStatus: true
};

export default function CollegeCardExample() {
  return (
    <div className="p-4 max-w-md">
      <CollegeCard
        college={mockCollege}
        onViewDetails={(id) => console.log('View details:', id)}
        onToggleCompare={(id, checked) => console.log('Toggle compare:', id, checked)}
      />
    </div>
  );
}
