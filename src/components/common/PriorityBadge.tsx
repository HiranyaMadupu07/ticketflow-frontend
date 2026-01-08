import React from 'react';
import { Priority } from '@/types/ticket';
import { cn } from '@/lib/utils';

interface PriorityBadgeProps {
  priority: Priority;
}

const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  const classes = {
    low: 'priority-badge priority-low',
    medium: 'priority-badge priority-medium',
    high: 'priority-badge priority-high',
  };

  const labels = {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
  };

  return (
    <span className={cn(classes[priority])}>
      {labels[priority]}
    </span>
  );
};

export default PriorityBadge;
