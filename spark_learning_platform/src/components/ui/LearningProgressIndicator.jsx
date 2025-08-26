import React from 'react';
import Icon from '../AppIcon';

const LearningProgressIndicator = ({ 
  progress = 0, 
  total = 100, 
  label = "Course Progress",
  showPercentage = true,
  showDetails = true,
  size = 'default',
  variant = 'default',
  className = ''
}) => {
  const percentage = Math.min(Math.max((progress / total) * 100, 0), 100);
  const isCompleted = percentage >= 100;

  const sizeClasses = {
    sm: 'h-2',
    default: 'h-3',
    lg: 'h-4'
  };

  const getProgressColor = () => {
    if (isCompleted) return 'bg-success';
    if (percentage >= 75) return 'bg-primary';
    if (percentage >= 50) return 'bg-secondary';
    if (percentage >= 25) return 'bg-warning';
    return 'bg-muted-foreground';
  };

  const getStatusIcon = () => {
    if (isCompleted) return 'CheckCircle2';
    if (percentage >= 75) return 'TrendingUp';
    if (percentage >= 25) return 'Play';
    return 'Clock';
  };

  const getStatusColor = () => {
    if (isCompleted) return 'text-success';
    if (percentage >= 75) return 'text-primary';
    if (percentage >= 50) return 'text-secondary';
    if (percentage >= 25) return 'text-warning';
    return 'text-muted-foreground';
  };

  if (variant === 'circular') {
    const radius = size === 'sm' ? 16 : size === 'lg' ? 24 : 20;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className={`flex items-center space-x-3 ${className}`}>
        <div className="relative">
          <svg 
            className={`transform -rotate-90 ${size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-14 h-14' : 'w-12 h-12'}`}
            viewBox={`0 0 ${(radius + 4) * 2} ${(radius + 4) * 2}`}
          >
            <circle
              cx={radius + 4}
              cy={radius + 4}
              r={radius}
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              className="text-muted"
            />
            <circle
              cx={radius + 4}
              cy={radius + 4}
              r={radius}
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className={`transition-all duration-500 ease-out ${
                isCompleted ? 'text-success' : 
                percentage >= 75 ? 'text-primary' : 
                percentage >= 50 ? 'text-secondary' : 
                percentage >= 25 ? 'text-warning' : 'text-muted-foreground'
              }`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            {isCompleted ? (
              <Icon name="Check" size={size === 'sm' ? 12 : size === 'lg' ? 16 : 14} className="text-success" />
            ) : (
              <span className={`font-medium ${
                size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-sm' : 'text-xs'
              } text-foreground`}>
                {Math.round(percentage)}%
              </span>
            )}
          </div>
        </div>
        {showDetails && (
          <div className="flex-1 min-w-0">
            <p className={`font-medium ${size === 'sm' ? 'text-sm' : 'text-base'} text-foreground truncate`}>
              {label}
            </p>
            <p className={`${size === 'sm' ? 'text-xs' : 'text-sm'} text-muted-foreground`}>
              {progress} of {total} completed
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {showDetails && (
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon 
              name={getStatusIcon()} 
              size={16} 
              className={`${getStatusColor()} transition-colors`} 
            />
            <span className="text-sm font-medium text-foreground">{label}</span>
          </div>
          {showPercentage && (
            <span className="text-sm font-medium text-muted-foreground">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div className="relative">
        <div className={`w-full ${sizeClasses?.[size]} bg-muted rounded-full overflow-hidden`}>
          <div
            className={`h-full ${getProgressColor()} transition-all duration-500 ease-out rounded-full relative`}
            style={{ width: `${percentage}%` }}
          >
            {percentage > 0 && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 rounded-full"></div>
            )}
          </div>
        </div>
        
        {isCompleted && (
          <div className="absolute right-0 top-1/2 transform translate-x-1 -translate-y-1/2">
            <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center shadow-elevation-1">
              <Icon name="Check" size={12} color="white" />
            </div>
          </div>
        )}
      </div>
      {showDetails && (
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{progress} completed</span>
          <span>{total - progress} remaining</span>
        </div>
      )}
    </div>
  );
};

// Preset variants for common use cases
export const CourseProgressIndicator = ({ courseTitle, lessonsCompleted, totalLessons, ...props }) => (
  <LearningProgressIndicator
    progress={lessonsCompleted}
    total={totalLessons}
    label={courseTitle}
    {...props}
  />
);

export const ModuleProgressIndicator = ({ moduleTitle, progress, ...props }) => (
  <LearningProgressIndicator
    progress={progress}
    total={100}
    label={moduleTitle}
    variant="circular"
    size="sm"
    {...props}
  />
);

export const SkillProgressIndicator = ({ skillName, level, maxLevel = 5, ...props }) => (
  <LearningProgressIndicator
    progress={level}
    total={maxLevel}
    label={skillName}
    showPercentage={false}
    {...props}
  />
);

export default LearningProgressIndicator;