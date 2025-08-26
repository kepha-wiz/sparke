import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RelatedCourses = ({ courses, title = "Related Courses" }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(price);
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'text-success bg-success/10';
      case 'Intermediate': return 'text-warning bg-warning/10';
      case 'Advanced': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-muted/30 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-heading font-bold text-foreground mb-2">
            {title}
          </h2>
          <p className="text-muted-foreground">
            Continue your learning journey with these recommended courses
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses?.map((course) => (
            <div key={course?.id} className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-elevation-2 transition-shadow group">
              {/* Course Image */}
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={course?.thumbnail}
                  alt={course?.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(course?.level)}`}>
                    {course?.level}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <button className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                    <Icon name="Heart" size={16} className="text-muted-foreground" />
                  </button>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                <div className="mb-3">
                  <span className="text-xs text-primary font-medium">{course?.category}</span>
                </div>
                
                <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {course?.title}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {course?.shortDescription}
                </p>

                {/* Instructor */}
                <div className="flex items-center space-x-2 mb-4">
                  <Image
                    src={course?.instructor?.avatar}
                    alt={course?.instructor?.name}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <span className="text-sm text-muted-foreground">{course?.instructor?.name}</span>
                </div>

                {/* Course Stats */}
                <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={14} />
                      <span>{course?.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Users" size={14} />
                      <span>{course?.enrolledCount?.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)]?.map((_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={14}
                        className={i < Math.floor(course?.rating) ? 'text-warning fill-current' : 'text-muted'}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-foreground">{course?.rating}</span>
                  <span className="text-sm text-muted-foreground">
                    ({course?.reviewCount?.toLocaleString()})
                  </span>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-foreground">
                      {formatPrice(course?.price)}
                    </span>
                    {course?.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {formatPrice(course?.originalPrice)}
                      </span>
                    )}
                  </div>
                  <Button variant="outline" size="sm">
                    View Course
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-8">
          <Button variant="outline" size="lg" iconName="ArrowRight" iconPosition="right">
            View All Courses
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RelatedCourses;