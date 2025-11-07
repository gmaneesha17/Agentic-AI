import { Badge } from "@/components/ui/badge";
import { CollegeTier } from "@shared/schema";

interface TierBadgeProps {
  tier: CollegeTier;
}

const tierColors = {
  'IIT': 'bg-primary text-primary-foreground border-primary-border',
  'NIT': 'bg-chart-2/90 text-white border-chart-2',
  'IIIT': 'bg-chart-3/90 text-white border-chart-3',
  'State': 'bg-chart-4/90 text-white border-chart-4',
  'Private': 'bg-secondary text-secondary-foreground border-secondary-border'
};

export default function TierBadge({ tier }: TierBadgeProps) {
  return (
    <Badge 
      variant="outline" 
      className={`${tierColors[tier]} font-medium`}
      data-testid={`badge-tier-${tier.toLowerCase()}`}
    >
      {tier}
    </Badge>
  );
}
