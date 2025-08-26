import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CourseCard = ({ course, className = '' }) => {
  const [isWishlisted, setIsWishlisted] = useState(course?.isWishlisted || false);

  const handleWishlistToggle = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const getDifficultyColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'beginner': return 'text-success bg-success/10';
      case 'intermediate': return 'text-warning bg-warning/10';
      case 'advanced': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const formatPrice = (price) => {
    if (price === 0) return 'Free';
    return `$${price}`;
  };

  const formatDuration = (hours) => {
    if (hours < 1) return `${Math.round(hours * 60)}min`;
    return `${hours}h`;
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars?.push(
        <Icon key={i} name="Star" size={14} className="text-warning fill-current" />
      );
    }

    if (hasHalfStar) {
      stars?.push(
        <Icon key="half" name="StarHalf" size={14} className="text-warning fill-current" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars?.push(
        <Icon key={`empty-${i}`} name="Star" size={14} className="text-muted-foreground" />
      );
    }

    return stars;
  };

  return (
    <div className={`group bg-card border border-border rounded-lg overflow-hidden hover:shadow-elevation-2 transition-all duration-300 hover:-translate-y-1 ${className}`}>
      <Link to={`/course-detail?id=${course?.id}`} className="block">
        {/* Course Thumbnail */}
        <div className="relative overflow-hidden">
          <Image
            src={course?.thumbnail}
            alt={course?.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Wishlist Button */}
          <button
            onClick={handleWishlistToggle}
            className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-micro shadow-sm"
          >
            <Icon 
              name="Heart" 
              size={16} 
              className={`transition-colors ${
                isWishlisted ? 'text-error fill-current' : 'text-muted-foreground'
              }`} 
            />
          </button>

          {/* Course Badge */}
          {course?.isBestseller && (
            <div className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded">
              Bestseller
            </div>
          )}

          {/* Duration Overlay */}
          <div className="absolute bottom-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
            {formatDuration(course?.duration)}
          </div>
        </div>

        {/* Course Content */}
        <div className="p-4">
          {/* Course Title */}
          <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {course?.title}
          </h3>

          {/* Instructor */}
          <p className="text-sm text-muted-foreground mb-3">
            by {course?.instructor}
          </p>

          {/* Course Meta */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              {/* Rating */}
              <div className="flex items-center space-x-1">
                <div className="flex items-center">
                  {renderStars(course?.rating)}
                </div>
                <span className="text-sm font-medium text-foreground">
                  {course?.rating}
                </span>
                <span className="text-xs text-muted-foreground">
                  ({course?.reviewCount})
                </span>
              </div>
            </div>

            {/* Difficulty Level */}
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${getDifficultyColor(course?.level)}`}>
              {course?.level}
            </span>
          </div>

          {/* Course Stats */}
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
            <div className="flex items-center space-x-1">
              <Icon name="Users" size={12} />
              <span>{course?.enrolledCount?.toLocaleString()} students</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={12} />
              <span>Updated {course?.lastUpdated}</span>
            </div>
          </div>

          {/* Skills Tags */}
          <div className="flex flex-wrap gap-1 mb-4">
            {course?.skills?.slice(0, 3)?.map((skill, index) => (
              <span
                key={index}
                className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded"
              >
                {skill}
              </span>
            ))}
            {course?.skills?.length > 3 && (
              <span className="text-xs text-muted-foreground">
                +{course?.skills?.length - 3} more
              </span>
            )}
          </div>

          {/* Price and Enroll */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold text-foreground">
                {formatPrice(course?.price)}
              </span>
              {course?.originalPrice && course?.originalPrice > course?.price && (
                <span className="text-sm text-muted-foreground line-through">
                  ${course?.originalPrice}
                </span>
              )}
            </div>

            <Button
              variant="default"
              size="sm"
              onClick={(e) => {
                e?.preventDefault();
                e?.stopPropagation();
                // Handle enrollment
              }}
            >
              Enroll Now
            </Button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CourseCard;