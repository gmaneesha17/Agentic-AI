import { Badge } from "@/components/ui/badge";
import { FitLevel } from "@shared/schema";
import { CheckCircle, AlertCircle, TrendingUp } from "lucide-react";

interface FitBadgeProps {
  fitLevel: FitLevel;
  className?: string;
}

const fitConfig = {
  'Safe': {
    color: 'bg-chart-2/90 text-white border-chart-2',
    icon: CheckCircle,
    label: 'Safe'
  },
  'Moderate': {
    color: 'bg-chart-4/90 text-white border-chart-4',
    icon: AlertCircle,
    label: 'Moderate'
  },
  'Reach': {
    color: 'bg-chart-5/90 text-white border-chart-5',
    icon: TrendingUp,
    label: 'Reach'
  }
};

export default function FitBadge({ fitLevel, className = '' }: FitBadgeProps) {
  const config = fitConfig[fitLevel];
  const Icon = config.icon;
  
  return (
    <Badge 
      variant="outline"
      className={`${config.color} font-medium ${className}`}
      data-testid={`badge-fit-${fitLevel.toLowerCase()}`}
    >
      <Icon className="w-3 h-3 mr-1" />
      {config.label}
    </Badge>
  );
}
