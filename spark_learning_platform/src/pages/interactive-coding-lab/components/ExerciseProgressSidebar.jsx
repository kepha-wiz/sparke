import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ExerciseProgressSidebar = ({ 
  exercises = [], 
  currentExerciseId, 
  onExerciseSelect,
  userProgress = {},
  className = ''
}) => {
  const getExerciseStatus = (exerciseId) => {
    const progress = userProgress?.[exerciseId];
    if (progress?.completed) return 'completed';
    if (progress?.attempted) return 'attempted';
    if (exerciseId === currentExerciseId) return 'current';
    return 'locked';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return 'CheckCircle2';
      case 'attempted': return 'Clock';
      case 'current': return 'Play';
      case 'locked': return 'Lock';
      default: return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success bg-success/10 border-success/20';
      case 'attempted': return 'text-warning bg-warning/10 border-warning/20';
      case 'current': return 'text-primary bg-primary/10 border-primary/20';
      case 'locked': return 'text-muted-foreground bg-muted/10 border-border';
      default: return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Beginner': return 'text-success';
      case 'Intermediate': return 'text-warning';
      case 'Advanced': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const completedCount = exercises?.filter(ex => getExerciseStatus(ex?.id) === 'completed')?.length;
  const progressPercentage = exercises?.length > 0 ? (completedCount / exercises?.length) * 100 : 0;

  return (
    <div className={`h-full bg-card border border-border rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/20">
        <h3 className="font-semibold text-foreground mb-3">Exercise Progress</h3>
        
        {/* Overall Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Completed</span>
            <span className="font-medium text-foreground">{completedCount}/{exercises?.length}</span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <div className="text-xs text-muted-foreground text-center">
            {Math.round(progressPercentage)}% Complete
          </div>
        </div>
      </div>
      {/* Exercise List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-2 space-y-1">
          {exercises?.map((exercise, index) => {
            const status = getExerciseStatus(exercise?.id);
            const isClickable = status !== 'locked';
            const progress = userProgress?.[exercise?.id];

            return (
              <button
                key={exercise?.id}
                onClick={() => isClickable && onExerciseSelect(exercise?.id)}
                disabled={!isClickable}
                className={`w-full p-3 rounded-lg border transition-all duration-200 text-left ${
                  getStatusColor(status)
                } ${
                  isClickable 
                    ? 'hover:shadow-sm cursor-pointer' 
                    : 'cursor-not-allowed opacity-60'
                } ${
                  status === 'current' ? 'ring-2 ring-primary/20' : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <Icon 
                      name={getStatusIcon(status)} 
                      size={16} 
                      className={status === 'completed' ? 'text-success' : 
                                status === 'attempted' ? 'text-warning' :
                                status === 'current' ? 'text-primary' : 'text-muted-foreground'} 
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs font-medium text-muted-foreground">
                        Exercise {index + 1}
                      </span>
                      <span className={`text-xs font-medium ${getDifficultyColor(exercise?.difficulty)}`}>
                        {exercise?.difficulty}
                      </span>
                    </div>
                    
                    <h4 className="font-medium text-sm text-foreground mb-1 line-clamp-2">
                      {exercise?.title}
                    </h4>
                    
                    <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                      <span className="flex items-center">
                        <Icon name="Clock" size={12} className="mr-1" />
                        {exercise?.estimatedTime}
                      </span>
                      <span className="flex items-center">
                        <Icon name="Code" size={12} className="mr-1" />
                        {exercise?.language}
                      </span>
                    </div>

                    {/* Progress indicators */}
                    {progress && (
                      <div className="mt-2 flex items-center space-x-2">
                        {progress?.hintsUsed > 0 && (
                          <div className="flex items-center space-x-1">
                            <Icon name="Lightbulb" size={10} className="text-warning" />
                            <span className="text-xs text-warning">{progress?.hintsUsed}</span>
                          </div>
                        )}
                        {progress?.attempts > 0 && (
                          <div className="flex items-center space-x-1">
                            <Icon name="RotateCcw" size={10} className="text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{progress?.attempts}</span>
                          </div>
                        )}
                        {progress?.completed && (
                          <div className="flex items-center space-x-1">
                            <Icon name="Trophy" size={10} className="text-success" />
                            <span className="text-xs text-success">Solved</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      {/* Footer Actions */}
      <div className="p-4 border-t border-border bg-muted/20">
        <div className="space-y-2">
          <Button 
            variant="outline" 
            size="sm" 
            fullWidth
            iconName="RotateCcw"
            iconPosition="left"
          >
            Reset Progress
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            fullWidth
            iconName="Download"
            iconPosition="left"
          >
            Export Solutions
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExerciseProgressSidebar;