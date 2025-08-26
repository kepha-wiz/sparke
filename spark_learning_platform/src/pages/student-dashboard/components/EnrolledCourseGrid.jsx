import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import LearningProgressIndicator from '../../../components/ui/LearningProgressIndicator';

const EnrolledCourseGrid = ({ courses }) => {
  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Beginner': return 'text-success bg-success/10';
      case 'Intermediate': return 'text-warning bg-warning/10';
      case 'Advanced': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {courses?.map((course) => (
        <div key={course?.id} className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-elevation-2 transition-all duration-300 group">
          <div className="relative">
            <div className="w-full h-48 overflow-hidden">
              <Image
                src={course?.thumbnail}
                alt={course?.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="absolute top-3 left-3">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(course?.level)}`}>
                {course?.level}
              </span>
            </div>
            <div className="absolute top-3 right-3">
              <div className="bg-black/50 backdrop-blur-sm rounded-full p-2">
                <Icon name="BookOpen" size={16} color="white" />
              </div>
            </div>
          </div>

          <div className="p-5 space-y-4">
            <div>
              <h3 className="font-semibold text-lg text-foreground mb-2 line-clamp-2">
                {course?.title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {course?.description}
              </p>
            </div>

            <div className="space-y-3">
              <LearningProgressIndicator
                progress={course?.completedLessons}
                total={course?.totalLessons}
                label=""
                showDetails={false}
                size="sm"
              />
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {course?.completedLessons}/{course?.totalLessons} lessons
                </span>
                <span className="font-medium text-foreground">
                  {Math.round((course?.completedLessons / course?.totalLessons) * 100)}%
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon name="Play" size={14} />
                <span>Next: {course?.nextLesson}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon name="Clock" size={14} />
                <span>{course?.estimatedTime} remaining</span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Link to={`/course-detail?id=${course?.id}`} className="flex-1">
                <Button variant="default" fullWidth size="sm">
                  Continue
                </Button>
              </Link>
              <Button variant="outline" size="sm" iconName="MoreHorizontal" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EnrolledCourseGrid;