import React from 'react';
import { Status } from '@/types/ticket';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: Status;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const classes = {
    open: 'status-badge status-open',
    'in-progress': 'status-badge status-in-progress',
    resolved: 'status-badge status-resolved',
    closed: 'status-badge status-closed',
  };

  const labels = {
    open: 'Open',
    'in-progress': 'In Progress',
    resolved: 'Resolved',
    closed: 'Closed',
  };

  return (
    <span className={cn(classes[status])}>
      {labels[status]}
    </span>
  );
};

export default StatusBadge;
