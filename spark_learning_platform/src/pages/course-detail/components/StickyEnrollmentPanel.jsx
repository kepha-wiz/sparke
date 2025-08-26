import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StickyEnrollmentPanel = ({ course, onEnroll, isVisible = true }) => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.querySelector('[data-hero-section]');
      if (heroSection) {
        const heroBottom = heroSection?.offsetTop + heroSection?.offsetHeight;
        setIsSticky(window.scrollY > heroBottom);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(price);
  };

  if (!isVisible || !isSticky) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-elevation-3 lg:hidden">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="BookOpen" size={20} className="text-primary" />
              </div>
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-foreground text-sm truncate">
                {course?.title}
              </h3>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  {[...Array(5)]?.map((_, i) => (
                    <Icon
                      key={i}
                      name="Star"
                      size={12}
                      className={i < Math.floor(course?.rating) ? 'text-warning fill-current' : 'text-muted'}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">
                  {course?.rating} ({course?.reviewCount?.toLocaleString()})
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="flex items-center space-x-1">
                <span className="text-lg font-bold text-foreground">
                  {formatPrice(course?.price)}
                </span>
                {course?.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    {formatPrice(course?.originalPrice)}
                  </span>
                )}
              </div>
              {course?.originalPrice && (
                <span className="text-xs text-success font-medium">
                  Save {Math.round(((course?.originalPrice - course?.price) / course?.originalPrice) * 100)}%
                </span>
              )}
            </div>
            
            <Button
              variant="default"
              size="sm"
              onClick={onEnroll}
              iconName="ShoppingCart"
              iconPosition="left"
            >
              Enroll
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StickyEnrollmentPanel;