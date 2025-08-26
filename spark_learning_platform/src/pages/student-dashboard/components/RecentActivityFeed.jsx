import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const RecentActivityFeed = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'forum_reply': return 'MessageCircle';
      case 'announcement': return 'Megaphone';
      case 'peer_interaction': return 'Users';
      case 'course_completion': return 'CheckCircle';
      case 'assignment_graded': return 'FileCheck';
      case 'new_course': return 'BookOpen';
      case 'certificate': return 'Award';
      case 'discussion': return 'MessageSquare';
      default: return 'Bell';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'forum_reply': return 'text-primary bg-primary/10';
      case 'announcement': return 'text-accent bg-accent/10';
      case 'peer_interaction': return 'text-secondary bg-secondary/10';
      case 'course_completion': return 'text-success bg-success/10';
      case 'assignment_graded': return 'text-warning bg-warning/10';
      case 'new_course': return 'text-primary bg-primary/10';
      case 'certificate': return 'text-warning bg-warning/10';
      case 'discussion': return 'text-muted-foreground bg-muted';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const activityDate = new Date(date);
    const diffInMinutes = Math.floor((now - activityDate) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return activityDate?.toLocaleDateString();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Recent Activity</h2>
        <button className="text-primary hover:text-primary/80 text-sm font-medium transition-colors">
          View All
        </button>
      </div>
      <div className="space-y-4">
        {activities?.map((activity) => (
          <div key={activity?.id} className="flex gap-4 p-4 hover:bg-muted/50 rounded-lg transition-colors">
            <div className={`w-10 h-10 rounded-full ${getActivityColor(activity?.type)} flex items-center justify-center flex-shrink-0`}>
              <Icon name={getActivityIcon(activity?.type)} size={16} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">{activity?.actor}</span>
                    <span className="text-muted-foreground"> {activity?.action}</span>
                    {activity?.target && (
                      <Link to={activity?.link || '#'} className="text-primary hover:text-primary/80 font-medium">
                        {activity?.target}
                      </Link>
                    )}
                  </p>
                  
                  {activity?.content && (
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {activity?.content}
                    </p>
                  )}
                  
                  {activity?.course && (
                    <div className="flex items-center gap-2 mt-2">
                      <Icon name="BookOpen" size={12} className="text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{activity?.course}</span>
                    </div>
                  )}
                </div>
                
                <div className="text-xs text-muted-foreground whitespace-nowrap">
                  {formatTimeAgo(activity?.timestamp)}
                </div>
              </div>
            </div>
            
            {activity?.avatar && (
              <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={activity?.avatar}
                  alt={activity?.actor}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Icon name="Rss" size={16} />
          <span>Stay updated with your learning community</span>
        </div>
      </div>
    </div>
  );
};

export default RecentActivityFeed;