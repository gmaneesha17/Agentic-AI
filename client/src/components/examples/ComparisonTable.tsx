import ComparisonTable from '../ComparisonTable';
import { INDIAN_COLLEGES } from '@shared/collegeData';

export default function ComparisonTableExample() {
  return (
    <ComparisonTable
      colleges={INDIAN_COLLEGES.slice(0, 3)}
      onRemove={(id) => console.log('Remove:', id)}
      onClose={() => console.log('Close comparison')}
    />
  );
}
