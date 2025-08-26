import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CourseHero = ({ course, onEnroll }) => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const handleVideoPlay = () => {
    setIsVideoPlaying(true);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(price);
  };

  return (
    <div className="bg-gradient-to-br from-primary/5 to-secondary/5 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-8 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Video Preview */}
          <div className="relative">
            <div className="aspect-video bg-card rounded-lg overflow-hidden shadow-elevation-2">
              {!isVideoPlaying ? (
                <div className="relative w-full h-full">
                  <Image
                    src={course?.thumbnail}
                    alt={`${course?.title} preview`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <button
                      onClick={handleVideoPlay}
                      className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-elevation-2 hover:scale-105 transition-transform"
                    >
                      <Icon name="Play" size={24} className="text-primary ml-1" />
                    </button>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-black/70 text-white px-2 py-1 rounded text-sm font-medium">
                      Preview
                    </span>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full bg-black flex items-center justify-center">
                  <div className="text-center text-white">
                    <Icon name="Play" size={48} className="mx-auto mb-4 opacity-50" />
                    <p className="text-sm opacity-75">Video preview would play here</p>
                  </div>
                </div>
              )}
            </div>
            
            {/* Course Stats */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-card p-4 rounded-lg border border-border">
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-foreground">{course?.duration}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Total Duration</p>
              </div>
              <div className="bg-card p-4 rounded-lg border border-border">
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={16} className="text-secondary" />
                  <span className="text-sm font-medium text-foreground">{course?.enrolledCount?.toLocaleString()}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Students</p>
              </div>
            </div>
          </div>

          {/* Course Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  course?.level === 'Beginner' ? 'bg-success/10 text-success' :
                  course?.level === 'Intermediate'? 'bg-warning/10 text-warning' : 'bg-error/10 text-error'
                }`}>
                  {course?.level}
                </span>
                <span className="px-2 py-1 bg-muted rounded-full text-xs font-medium text-muted-foreground">
                  {course?.category}
                </span>
              </div>
              
              <h1 className="text-2xl lg:text-3xl font-heading font-bold text-foreground mb-4">
                {course?.title}
              </h1>
              
              <p className="text-muted-foreground text-lg leading-relaxed">
                {course?.shortDescription}
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                {[...Array(5)]?.map((_, i) => (
                  <Icon
                    key={i}
                    name="Star"
                    size={16}
                    className={i < Math.floor(course?.rating) ? 'text-warning fill-current' : 'text-muted'}
                  />
                ))}
                <span className="text-sm font-medium text-foreground ml-2">
                  {course?.rating}
                </span>
              </div>
              <span className="text-sm text-muted-foreground">
                ({course?.reviewCount?.toLocaleString()} reviews)
              </span>
            </div>

            {/* Instructor */}
            <div className="flex items-center space-x-4 p-4 bg-card rounded-lg border border-border">
              <Image
                src={course?.instructor?.avatar}
                alt={course?.instructor?.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="font-medium text-foreground">{course?.instructor?.name}</h3>
                <p className="text-sm text-muted-foreground">{course?.instructor?.title}</p>
                <div className="flex items-center space-x-4 mt-1">
                  <span className="text-xs text-muted-foreground">
                    {course?.instructor?.experience} experience
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {course?.instructor?.studentCount?.toLocaleString()} students
                  </span>
                </div>
              </div>
            </div>

            {/* Pricing & Enrollment */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-foreground">
                      {formatPrice(course?.price)}
                    </span>
                    {course?.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        {formatPrice(course?.originalPrice)}
                      </span>
                    )}
                  </div>
                  {course?.originalPrice && (
                    <span className="text-sm text-success font-medium">
                      Save {Math.round(((course?.originalPrice - course?.price) / course?.originalPrice) * 100)}%
                    </span>
                  )}
                </div>
                {course?.originalPrice && (
                  <div className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                    Limited Time
                  </div>
                )}
              </div>

              <Button
                variant="default"
                size="lg"
                fullWidth
                onClick={onEnroll}
                iconName="ShoppingCart"
                iconPosition="left"
                className="mb-3"
              >
                Enroll Now
              </Button>

              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-2">
                  30-day money-back guarantee
                </p>
                <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Smartphone" size={12} />
                    <span>Mobile access</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Award" size={12} />
                    <span>Certificate</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Infinity" size={12} />
                    <span>Lifetime access</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseHero;