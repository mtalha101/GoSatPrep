import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '../../lib/utils';

interface CircularProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color?: 'primary' | 'secondary' | 'accent' | 'green' | 'orange' | 'red';
  showLabel?: boolean;
}

const CircularProgress = forwardRef<HTMLDivElement, CircularProgressProps>(
  ({ 
    className, 
    value, 
    max = 100, 
    size = 120, 
    strokeWidth = 8,
    color = 'primary', 
    showLabel = true,
    ...props 
  }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (percentage / 100) * circumference;

    const colors = {
      primary: {
        stroke: 'stroke-primary-500',
        background: 'stroke-primary-200 dark:stroke-primary-800',
        text: 'text-primary-600 dark:text-primary-400',
      },
      secondary: {
        stroke: 'stroke-secondary-500',
        background: 'stroke-secondary-200 dark:stroke-secondary-800',
        text: 'text-secondary-600 dark:text-secondary-400',
      },
      accent: {
        stroke: 'stroke-accent-500',
        background: 'stroke-accent-200 dark:stroke-accent-800',
        text: 'text-accent-600 dark:text-accent-400',
      },
      green: {
        stroke: 'stroke-green-500',
        background: 'stroke-green-200 dark:stroke-green-800',
        text: 'text-green-600 dark:text-green-400',
      },
      orange: {
        stroke: 'stroke-orange-500',
        background: 'stroke-orange-200 dark:stroke-orange-800',
        text: 'text-orange-600 dark:text-orange-400',
      },
      red: {
        stroke: 'stroke-red-500',
        background: 'stroke-red-200 dark:stroke-red-800',
        text: 'text-red-600 dark:text-red-400',
      },
    };

    return (
      <div 
        ref={ref} 
        className={cn('inline-flex items-center justify-center', className)} 
        {...props}
      >
        <svg
          width={size}
          height={size}
          className="transform -rotate-90"
        >
          {/* Background circle - matches progress color but lighter */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            className={cn('transition-all duration-500', colors[color].background)}
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            className={cn('transition-all duration-500 ease-out', colors[color].stroke)}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        {showLabel && (
          <div className="absolute flex flex-col items-center justify-center">
            <span className={cn('text-2xl font-bold', colors[color].text)}>
              {Math.round(percentage)}%
            </span>
          </div>
        )}
      </div>
    );
  }
);

CircularProgress.displayName = 'CircularProgress';

export default CircularProgress;

