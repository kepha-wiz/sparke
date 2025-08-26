import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const CourseReviews = ({ course }) => {
  const [sortBy, setSortBy] = useState('newest');
  const [filterRating, setFilterRating] = useState('all');
  const [showAllReviews, setShowAllReviews] = useState(false);

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'highest', label: 'Highest Rating' },
    { value: 'lowest', label: 'Lowest Rating' },
    { value: 'helpful', label: 'Most Helpful' }
  ];

  const ratingOptions = [
    { value: 'all', label: 'All Ratings' },
    { value: '5', label: '5 Stars' },
    { value: '4', label: '4 Stars' },
    { value: '3', label: '3 Stars' },
    { value: '2', label: '2 Stars' },
    { value: '1', label: '1 Star' }
  ];

  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    course?.reviews?.forEach(review => {
      distribution[review.rating]++;
    });
    return distribution;
  };

  const ratingDistribution = getRatingDistribution();
  const totalReviews = course?.reviews?.length;

  const getFilteredAndSortedReviews = () => {
    let filtered = course?.reviews;
    
    if (filterRating !== 'all') {
      filtered = filtered?.filter(review => review?.rating === parseInt(filterRating));
    }

    switch (sortBy) {
      case 'newest':
        return filtered?.sort((a, b) => new Date(b.date) - new Date(a.date));
      case 'oldest':
        return filtered?.sort((a, b) => new Date(a.date) - new Date(b.date));
      case 'highest':
        return filtered?.sort((a, b) => b?.rating - a?.rating);
      case 'lowest':
        return filtered?.sort((a, b) => a?.rating - b?.rating);
      case 'helpful':
        return filtered?.sort((a, b) => b?.helpfulCount - a?.helpfulCount);
      default:
        return filtered;
    }
  };

  const displayedReviews = getFilteredAndSortedReviews();
  const reviewsToShow = showAllReviews ? displayedReviews : displayedReviews?.slice(0, 5);

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-8">
      {/* Rating Overview */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Overall Rating */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
              <span className="text-4xl font-bold text-foreground">{course?.rating}</span>
              <div className="flex items-center space-x-1">
                {[...Array(5)]?.map((_, i) => (
                  <Icon
                    key={i}
                    name="Star"
                    size={20}
                    className={i < Math.floor(course?.rating) ? 'text-warning fill-current' : 'text-muted'}
                  />
                ))}
              </div>
            </div>
            <p className="text-muted-foreground">
              Based on {totalReviews?.toLocaleString()} reviews
            </p>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1]?.map((rating) => (
              <div key={rating} className="flex items-center space-x-3">
                <span className="text-sm font-medium text-foreground w-8">
                  {rating}★
                </span>
                <div className="flex-1 bg-muted rounded-full h-2">
                  <div
                    className="bg-warning h-2 rounded-full transition-all"
                    style={{
                      width: `${totalReviews > 0 ? (ratingDistribution?.[rating] / totalReviews) * 100 : 0}%`
                    }}
                  />
                </div>
                <span className="text-sm text-muted-foreground w-12 text-right">
                  {ratingDistribution?.[rating]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Filters and Sorting */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 sm:space-x-4">
        <div className="flex items-center space-x-4">
          <Select
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
            placeholder="Sort by"
            className="w-40"
          />
          <Select
            options={ratingOptions}
            value={filterRating}
            onChange={setFilterRating}
            placeholder="Filter by rating"
            className="w-40"
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Showing {reviewsToShow?.length} of {displayedReviews?.length} reviews
        </div>
      </div>
      {/* Reviews List */}
      <div className="space-y-6">
        {reviewsToShow?.map((review) => (
          <div key={review?.id} className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-start space-x-4">
              <Image
                src={review?.user?.avatar}
                alt={review?.user?.name}
                className="w-12 h-12 rounded-full object-cover flex-shrink-0"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-medium text-foreground">{review?.user?.name}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)]?.map((_, i) => (
                          <Icon
                            key={i}
                            name="Star"
                            size={14}
                            className={i < review?.rating ? 'text-warning fill-current' : 'text-muted'}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {formatDate(review?.date)}
                      </span>
                    </div>
                  </div>
                  {review?.verified && (
                    <span className="bg-success/10 text-success px-2 py-1 rounded text-xs font-medium">
                      Verified Purchase
                    </span>
                  )}
                </div>

                <p className="text-muted-foreground leading-relaxed mb-4">
                  {review?.comment}
                </p>

                {/* Review Actions */}
                <div className="flex items-center space-x-4">
                  <button className="flex items-center space-x-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Icon name="ThumbsUp" size={14} />
                    <span>Helpful ({review?.helpfulCount})</span>
                  </button>
                  <button className="flex items-center space-x-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Icon name="MessageSquare" size={14} />
                    <span>Reply</span>
                  </button>
                  <button className="flex items-center space-x-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Icon name="Flag" size={14} />
                    <span>Report</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Load More Reviews */}
      {displayedReviews?.length > 5 && !showAllReviews && (
        <div className="text-center">
          <Button
            variant="outline"
            onClick={() => setShowAllReviews(true)}
            iconName="ChevronDown"
            iconPosition="right"
          >
            Show All {displayedReviews?.length} Reviews
          </Button>
        </div>
      )}
      {/* Write Review CTA */}
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5 p-6 rounded-lg border border-border text-center">
        <h3 className="font-semibold text-foreground mb-2">Share Your Experience</h3>
        <p className="text-muted-foreground mb-4">
          Help other students by sharing your thoughts about this course
        </p>
        <Button variant="default" iconName="Edit3" iconPosition="left">
          Write a Review
        </Button>
      </div>
    </div>
  );
};

export default CourseReviews;