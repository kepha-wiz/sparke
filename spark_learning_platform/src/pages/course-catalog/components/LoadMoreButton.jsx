import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const LoadMoreButton = ({ 
  onLoadMore, 
  loading, 
  hasMore, 
  currentCount, 
  totalCount,
  className = '' 
}) => {
  if (!hasMore) {
    return (
      <div className={`text-center py-8 ${className}`}>
        <div className="inline-flex items-center space-x-2 text-muted-foreground">
          <Icon name="CheckCircle2" size={20} className="text-success" />
          <span className="text-sm">
            You've viewed all {totalCount} courses
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`text-center py-8 ${className}`}>
      <div className="space-y-4">
        <div className="text-sm text-muted-foreground">
          Showing {currentCount} of {totalCount} courses
        </div>
        
        <Button
          variant="outline"
          size="lg"
          onClick={onLoadMore}
          loading={loading}
          iconName={loading ? "Loader2" : "ChevronDown"}
          iconPosition="right"
          className="min-w-[160px]"
        >
          {loading ? 'Loading...' : 'Load More Courses'}
        </Button>

        {/* Progress indicator */}
        <div className="w-full max-w-xs mx-auto">
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentCount / totalCount) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadMoreButton;