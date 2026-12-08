import { CheckCircle2, AlertCircle, AlertTriangle } from 'lucide-react';
import { CROWD_LEVEL_META } from '../Services/crowdUtils';

const CROWD_ICONS = {
  'Low Crowd': CheckCircle2,
  'Moderate Crowd': AlertCircle,
  'High Crowd': AlertTriangle,
};

/**
 * Displays a standardized crowd-level indicator badge using Lucide icons.
 */
const CrowdBadge = ({ level, size = 'md' }) => {
  const meta = CROWD_LEVEL_META[level] || CROWD_LEVEL_META['Moderate Crowd'];
  const IconComponent = CROWD_ICONS[level] || AlertCircle;
  const sizeClass =
    size === 'sm' ? 'px-2 py-0.5 text-xs gap-1' : 'px-2.5 py-1 text-xs font-semibold gap-1.5';

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium whitespace-nowrap ${meta.badgeClass} ${sizeClass}`}
    >
      <IconComponent className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{meta.label}</span>
    </span>
  );
};

export default CrowdBadge;
