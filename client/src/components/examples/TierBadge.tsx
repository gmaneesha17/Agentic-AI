import TierBadge from '../TierBadge';

export default function TierBadgeExample() {
  return (
    <div className="flex gap-2 flex-wrap p-4">
      <TierBadge tier="IIT" />
      <TierBadge tier="NIT" />
      <TierBadge tier="IIIT" />
      <TierBadge tier="State" />
      <TierBadge tier="Private" />
    </div>
  );
}
