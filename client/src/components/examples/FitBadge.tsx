import FitBadge from '../FitBadge';

export default function FitBadgeExample() {
  return (
    <div className="flex gap-2 flex-wrap p-4">
      <FitBadge fitLevel="Safe" />
      <FitBadge fitLevel="Moderate" />
      <FitBadge fitLevel="Reach" />
    </div>
  );
}
