import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import LearningProgressIndicator from '../../../components/ui/LearningProgressIndicator';

const ContinueLearningCard = ({ course }) => {
  const timeAgo = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return 'Recently';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-elevation-2 transition-all duration-300">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-shrink-0">
          <div className="w-full lg:w-48 h-32 rounded-lg overflow-hidden">
            <Image
              src={course?.thumbnail}
              alt={course?.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <div className="flex-1 space-y-4">
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <Icon name="Clock" size={14} />
              <span>Last accessed {timeAgo(course?.lastAccessed)}</span>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">{course?.title}</h3>
            <p className="text-muted-foreground text-sm line-clamp-2">{course?.description}</p>
          </div>

          <div className="space-y-3">
            <LearningProgressIndicator
              progress={course?.completedLessons}
              total={course?.totalLessons}
              label="Course Progress"
              size="default"
            />
            
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                <span className="font-medium">Next:</span> {course?.nextLesson}
              </div>
              <div className="text-sm text-muted-foreground">
                {course?.estimatedTime} remaining
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Link to={`/course-detail?id=${course?.id}`}>
              <Button variant="default" iconName="Play" iconPosition="left">
                Resume Learning
              </Button>
            </Link>
            <Button variant="outline" iconName="BookOpen" iconPosition="left">
              View Course
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContinueLearningCard;