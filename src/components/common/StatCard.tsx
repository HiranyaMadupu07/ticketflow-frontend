import React from 'react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, trend, variant = 'default' }) => {
  const gradientClasses = {
    default: 'bg-card border border-border',
    primary: 'gradient-primary',
    success: 'gradient-success',
    warning: 'gradient-warning',
    danger: 'gradient-danger',
  };

  const isGradient = variant !== 'default';

  return (
    <div
      className={cn(
        'stat-card-gradient',
        gradientClasses[variant],
        !isGradient && 'stat-card'
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className={cn(
            'text-sm font-medium',
            isGradient ? 'text-white/80' : 'text-muted-foreground'
          )}>
            {title}
          </p>
          <p className={cn(
            'text-3xl font-bold mt-1',
            isGradient ? 'text-white' : 'text-foreground'
          )}>
            {value}
          </p>
          {trend && (
            <p className={cn(
              'text-xs mt-2',
              isGradient ? 'text-white/70' : (trend.isPositive ? 'text-success' : 'text-destructive')
            )}>
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}% from last week
            </p>
          )}
        </div>
        <div className={cn(
          'w-12 h-12 rounded-xl flex items-center justify-center',
          isGradient ? 'bg-white/20' : 'bg-primary/10'
        )}>
          <span className={isGradient ? 'text-white' : 'text-primary'}>
            {icon}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
