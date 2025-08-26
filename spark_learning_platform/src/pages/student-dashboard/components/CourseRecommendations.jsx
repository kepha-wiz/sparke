import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CourseRecommendations = ({ recommendations }) => {
  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Beginner': return 'text-success bg-success/10';
      case 'Intermediate': return 'text-warning bg-warning/10';
      case 'Advanced': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getReasonIcon = (reason) => {
    switch (reason) {
      case 'similar': return 'Users';
      case 'skill': return 'TrendingUp';
      case 'popular': return 'Star';
      case 'next': return 'ArrowRight';
      default: return 'Lightbulb';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Recommended for You</h2>
          <p className="text-sm text-muted-foreground mt-1">Based on your learning progress and goals</p>
        </div>
        <Link to="/course-catalog" className="text-primary hover:text-primary/80 text-sm font-medium transition-colors">
          View All Courses
        </Link>
      </div>
      <div className="space-y-4">
        {recommendations?.map((course) => (
          <div key={course?.id} className="flex gap-4 p-4 border border-border rounded-lg hover:shadow-elevation-1 transition-all duration-200">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 rounded-lg overflow-hidden">
                <Image
                  src={course?.thumbnail}
                  alt={course?.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-foreground line-clamp-1">{course?.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{course?.description}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getDifficultyColor(course?.level)}`}>
                  {course?.level}
                </span>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Icon name="Clock" size={14} />
                  <span>{course?.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Icon name="Users" size={14} />
                  <span>{course?.students} students</span>
                </div>
                <div className="flex items-center gap-1">
                  <Icon name="Star" size={14} />
                  <span>{course?.rating}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <Icon name={getReasonIcon(course?.recommendationReason)} size={14} className="text-primary" />
                  <span className="text-muted-foreground">{course?.recommendationText}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-foreground">${course?.price}</span>
                  <Link to={`/course-detail?id=${course?.id}`}>
                    <Button variant="outline" size="sm">
                      View Course
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <h3 className="font-medium text-foreground mb-2">Looking for something specific?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Tell us about your learning goals and we'll create a personalized learning path for you.
          </p>
          <Button variant="outline" iconName="Target" iconPosition="left">
            Set Learning Goals
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CourseRecommendations;