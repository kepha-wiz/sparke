import React from 'react';
import Icon from '../../../components/AppIcon';


const AchievementSection = ({ achievements }) => {
  const getAchievementIcon = (type) => {
    switch (type) {
      case 'certificate': return 'Award';
      case 'streak': return 'Flame';
      case 'skill': return 'Star';
      case 'milestone': return 'Trophy';
      default: return 'Medal';
    }
  };

  const getAchievementColor = (type) => {
    switch (type) {
      case 'certificate': return 'text-primary bg-primary/10';
      case 'streak': return 'text-accent bg-accent/10';
      case 'skill': return 'text-warning bg-warning/10';
      case 'milestone': return 'text-success bg-success/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Achievements</h2>
        <button className="text-primary hover:text-primary/80 text-sm font-medium transition-colors">
          View All
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {achievements?.map((achievement) => (
          <div key={achievement?.id} className="text-center p-4 rounded-lg border border-border hover:shadow-elevation-1 transition-all duration-200">
            <div className={`w-16 h-16 rounded-full ${getAchievementColor(achievement?.type)} flex items-center justify-center mx-auto mb-3`}>
              <Icon name={getAchievementIcon(achievement?.type)} size={24} />
            </div>
            <h3 className="font-medium text-foreground mb-1">{achievement?.title}</h3>
            <p className="text-sm text-muted-foreground mb-2">{achievement?.description}</p>
            <div className="text-xs text-muted-foreground">
              Earned {new Date(achievement.earnedDate)?.toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-primary mb-1">12</div>
            <div className="text-sm text-muted-foreground">Certificates</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-accent mb-1">45</div>
            <div className="text-sm text-muted-foreground">Day Streak</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-success mb-1">8</div>
            <div className="text-sm text-muted-foreground">Skills Mastered</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementSection;