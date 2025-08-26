import React, { useState, useEffect } from 'react';
import { useAuth } from '../../components/ui/AuthStateManager';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ContinueLearningCard from './components/ContinueLearningCard';
import EnrolledCourseGrid from './components/EnrolledCourseGrid';
import AchievementSection from './components/AchievementSection';
import ProgressAnalytics from './components/ProgressAnalytics';
import QuickActionsPanel from './components/QuickActionsPanel';
import CourseRecommendations from './components/CourseRecommendations';
import CalendarWidget from './components/CalendarWidget';
import RecentActivityFeed from './components/RecentActivityFeed';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date()?.getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  // Mock data for continue learning
  const continueLearningCourse = {
    id: 1,
    title: "Python for Data Science",
    description: "Master Python programming fundamentals and apply them to real-world data science projects. Learn pandas, numpy, matplotlib and more.",
    thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop",
    completedLessons: 12,
    totalLessons: 24,
    nextLesson: "Data Visualization with Matplotlib",
    estimatedTime: "2h 30m",
    lastAccessed: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
  };

  // Mock data for enrolled courses
  const enrolledCourses = [
    {
      id: 1,
      title: "Python for Data Science",
      description: "Master Python programming fundamentals and apply them to real-world data science projects.",
      thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=300&h=200&fit=crop",
      level: "Beginner",
      completedLessons: 12,
      totalLessons: 24,
      nextLesson: "Data Visualization with Matplotlib",
      estimatedTime: "2h 30m"
    },
    {
      id: 2,
      title: "Machine Learning Fundamentals",
      description: "Learn the core concepts of machine learning and build your first predictive models.",
      thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=300&h=200&fit=crop",
      level: "Intermediate",
      completedLessons: 8,
      totalLessons: 20,
      nextLesson: "Linear Regression Implementation",
      estimatedTime: "4h 15m"
    },
    {
      id: 3,
      title: "SQL for Data Analysis",
      description: "Master SQL queries and database management for effective data analysis.",
      thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=300&h=200&fit=crop",
      level: "Beginner",
      completedLessons: 15,
      totalLessons: 18,
      nextLesson: "Advanced JOIN Operations",
      estimatedTime: "1h 45m"
    },
    {
      id: 4,
      title: "Statistics for Data Science",
      description: "Build a strong foundation in statistical concepts essential for data science.",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop",
      level: "Intermediate",
      completedLessons: 5,
      totalLessons: 16,
      nextLesson: "Hypothesis Testing",
      estimatedTime: "5h 20m"
    },
    {
      id: 5,
      title: "Data Visualization with D3.js",
      description: "Create interactive and engaging data visualizations using D3.js library.",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop",
      level: "Advanced",
      completedLessons: 3,
      totalLessons: 22,
      nextLesson: "SVG Fundamentals",
      estimatedTime: "8h 10m"
    },
    {
      id: 6,
      title: "Deep Learning with TensorFlow",
      description: "Dive deep into neural networks and build sophisticated AI models.",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop",
      level: "Advanced",
      completedLessons: 2,
      totalLessons: 28,
      nextLesson: "Introduction to Neural Networks",
      estimatedTime: "12h 45m"
    }
  ];

  // Mock achievements data
  const achievements = [
    {
      id: 1,
      title: "Python Master",
      description: "Completed Python fundamentals",
      type: "certificate",
      earnedDate: "2024-08-20"
    },
    {
      id: 2,
      title: "45-Day Streak",
      description: "Consistent daily learning",
      type: "streak",
      earnedDate: "2024-08-25"
    },
    {
      id: 3,
      title: "SQL Expert",
      description: "Mastered database queries",
      type: "skill",
      earnedDate: "2024-08-18"
    },
    {
      id: 4,
      title: "First Course Complete",
      description: "Finished your first course",
      type: "milestone",
      earnedDate: "2024-08-15"
    }
  ];

  // Mock quick actions data
  const quickActions = [
    {
      id: 1,
      title: "Bookmarks",
      type: "bookmarks",
      count: 12,
      link: "/bookmarks"
    },
    {
      id: 2,
      title: "Downloads",
      type: "downloads",
      count: 8,
      link: "/downloads"
    },
    {
      id: 3,
      title: "Discussions",
      type: "discussions",
      count: 5,
      link: "/discussions"
    },
    {
      id: 4,
      title: "Coding Lab",
      type: "lab",
      link: "/interactive-coding-lab"
    },
    {
      id: 5,
      title: "Assignments",
      type: "assignments",
      count: 3,
      link: "/assignments"
    },
    {
      id: 6,
      title: "Calendar",
      type: "calendar",
      link: "/calendar"
    },
    {
      id: 7,
      title: "Resources",
      type: "resources",
      count: 24,
      link: "/resources"
    },
    {
      id: 8,
      title: "Certificates",
      type: "certificates",
      count: 4,
      link: "/certificates"
    }
  ];

  // Mock course recommendations
  const recommendations = [
    {
      id: 7,
      title: "Advanced Python Programming",
      description: "Take your Python skills to the next level with advanced concepts and best practices.",
      thumbnail: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=300&h=200&fit=crop",
      level: "Advanced",
      duration: "8 weeks",
      students: "2.1k",
      rating: "4.8",
      price: "89",
      recommendationReason: "skill",
      recommendationText: "Based on your Python progress"
    },
    {
      id: 8,
      title: "R Programming for Statistics",
      description: "Learn R programming language specifically designed for statistical computing and graphics.",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop",
      level: "Beginner",
      duration: "6 weeks",
      students: "1.8k",
      rating: "4.7",
      price: "69",
      recommendationReason: "similar",
      recommendationText: "Students like you also took"
    },
    {
      id: 9,
      title: "Big Data with Apache Spark",
      description: "Process and analyze large datasets using Apache Spark and distributed computing.",
      thumbnail: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=300&h=200&fit=crop",
      level: "Advanced",
      duration: "10 weeks",
      students: "956",
      rating: "4.9",
      price: "129",
      recommendationReason: "next",
      recommendationText: "Next step in your learning path"
    }
  ];

  // Mock calendar events
  const calendarEvents = [
    {
      id: 1,
      title: "Python Webinar",
      date: "2024-08-28",
      time: "2:00 PM",
      type: "webinar"
    },
    {
      id: 2,
      title: "ML Assignment Due",
      date: "2024-08-30",
      time: "11:59 PM",
      type: "assignment"
    },
    {
      id: 3,
      title: "Statistics Quiz",
      date: "2024-09-02",
      time: "10:00 AM",
      type: "exam"
    },
    {
      id: 4,
      title: "Project Submission",
      date: "2024-09-05",
      time: "11:59 PM",
      type: "deadline"
    }
  ];

  // Mock recent activities
  const recentActivities = [
    {
      id: 1,
      type: "forum_reply",
      actor: "Sarah Chen",
      action: "replied to your question in",
      target: "Python Basics Discussion",
      content: "Great question! Here\'s how you can handle that exception...",
      course: "Python for Data Science",
      timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      type: "announcement",
      actor: "Dr. Michael Rodriguez",
      action: "posted a new announcement in",
      target: "Machine Learning Fundamentals",
      content: "New assignment has been posted. Please check the requirements and submit by Friday.",
      course: "Machine Learning Fundamentals",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 3,
      type: "peer_interaction",
      actor: "Alex Thompson",
      action: "started following your progress in",
      target: "SQL for Data Analysis",
      course: "SQL for Data Analysis",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 4,
      type: "course_completion",
      actor: "You",
      action: "completed",
      target: "Chapter 5: Data Cleaning",
      course: "Python for Data Science",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    },
    {
      id: 5,
      type: "assignment_graded",
      actor: "Prof. Lisa Wang",
      action: "graded your assignment in",
      target: "Statistics Project #2",
      content: "Excellent work! Your analysis was thorough and well-presented. Grade: A",
      course: "Statistics for Data Science",
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    }
  ];

  // Mock analytics data for ProgressAnalytics component
  const analyticsData = {
    totalCourses: 6,
    completedCourses: 1,
    totalLessons: 128,
    completedLessons: 45,
    totalHours: 156.5,
    studiedHours: 23.5,
    currentStreak: 45,
    longestStreak: 67,
    weeklyProgress: [
      { week: 'Week 1', hours: 8.5, lessons: 12 },
      { week: 'Week 2', hours: 12.2, lessons: 18 },
      { week: 'Week 3', hours: 15.8, lessons: 22 },
      { week: 'Week 4', hours: 9.3, lessons: 14 }
    ],
    skillProgress: [
      { skill: 'Python', progress: 75, level: 'Intermediate' },
      { skill: 'SQL', progress: 90, level: 'Advanced' },
      { skill: 'Statistics', progress: 40, level: 'Beginner' },
      { skill: 'Machine Learning', progress: 25, level: 'Beginner' }
    ]
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'courses', label: 'My Courses', icon: 'BookOpen' },
    { id: 'progress', label: 'Progress', icon: 'TrendingUp' },
    { id: 'activity', label: 'Activity', icon: 'Activity' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} onLogout={logout} />
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {greeting}, {user?.name || 'Student'}! 👋
              </h1>
              <p className="text-muted-foreground">
                Ready to continue your data science journey? You&apos;re making great progress!
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" iconName="Calendar" iconPosition="left">
                Schedule
              </Button>
              <Button variant="default" iconName="Play" iconPosition="left">
                Continue Learning
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="border-b border-border">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                    activeTab === tab?.id
                      ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Continue Learning Section */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-foreground">Continue Learning</h2>
                <Icon name="Zap" size={24} className="text-primary" />
              </div>
              <ContinueLearningCard course={continueLearningCourse} />
            </section>

            {/* Three Column Layout for Desktop */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
              {/* Main Content - Left & Center */}
              <div className="xl:col-span-8 space-y-8">
                {/* Quick Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-card border border-border rounded-lg p-6 text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon name="BookOpen" size={24} className="text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground mb-1">6</div>
                    <div className="text-sm text-muted-foreground">Enrolled Courses</div>
                  </div>
                  
                  <div className="bg-card border border-border rounded-lg p-6 text-center">
                    <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon name="CheckCircle" size={24} className="text-success" />
                    </div>
                    <div className="text-2xl font-bold text-foreground mb-1">45</div>
                    <div className="text-sm text-muted-foreground">Lessons Completed</div>
                  </div>
                  
                  <div className="bg-card border border-border rounded-lg p-6 text-center">
                    <div className="w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon name="Clock" size={24} className="text-warning" />
                    </div>
                    <div className="text-2xl font-bold text-foreground mb-1">23.5</div>
                    <div className="text-sm text-muted-foreground">Hours This Week</div>
                  </div>
                </div>

                {/* Achievements */}
                <AchievementSection achievements={achievements} />

                {/* Course Recommendations */}
                <CourseRecommendations recommendations={recommendations} />
              </div>

              {/* Sidebar - Right */}
              <div className="xl:col-span-4 space-y-6">
                <QuickActionsPanel quickActions={quickActions} />
                <CalendarWidget events={calendarEvents} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'courses' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-foreground">My Enrolled Courses</h2>
              <div className="flex items-center gap-3">
                <Button variant="outline" iconName="Filter" iconPosition="left">
                  Filter
                </Button>
                <Button variant="outline" iconName="Grid3X3" />
              </div>
            </div>
            <EnrolledCourseGrid courses={enrolledCourses} />
          </div>
        )}

        {activeTab === 'progress' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-foreground">Learning Progress</h2>
              <Button variant="outline" iconName="Download" iconPosition="left">
                Export Report
              </Button>
            </div>
            <ProgressAnalytics analyticsData={analyticsData} />
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-foreground">Recent Activity</h2>
              <Button variant="outline" iconName="Settings" iconPosition="left">
                Preferences
              </Button>
            </div>
            <RecentActivityFeed activities={recentActivities} />
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;