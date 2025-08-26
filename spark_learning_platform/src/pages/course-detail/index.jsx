import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from './components/Breadcrumb';
import CourseHero from './components/CourseHero';
import CourseNavigation from './components/CourseNavigation';
import CourseOverview from './components/CourseOverview';
import CourseCurriculum from './components/CourseCurriculum';
import CourseInstructor from './components/CourseInstructor';
import CourseReviews from './components/CourseReviews';
import RelatedCourses from './components/RelatedCourses';
import StickyEnrollmentPanel from './components/StickyEnrollmentPanel';

const CourseDetail = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [isEnrolled, setIsEnrolled] = useState(false);

  const courseId = searchParams?.get('id') || '1';

  // Mock course data
  const courseData = {
    id: 1,
    title: "Complete Python for Data Science Bootcamp",
    shortDescription: "Master Python programming and data science fundamentals with hands-on projects and real-world applications.",
    fullDescription: `This comprehensive Python for Data Science course is designed to take you from beginner to proficient data scientist. You'll learn Python programming fundamentals, data manipulation with pandas, data visualization with matplotlib and seaborn, statistical analysis, and machine learning basics.\n\nThe course includes over 40 hours of video content, 15+ hands-on projects, and real-world datasets to practice with. By the end of this course, you'll have the skills to analyze data, create compelling visualizations, and build predictive models using Python.`,
    category: "Data Science",
    level: "Beginner",
    rating: 4.8,
    reviewCount: 12847,
    enrolledCount: 45623,
    price: 89.99,
    originalPrice: 199.99,
    duration: "42h 30m",
    totalDuration: "42h 30m",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop",
    instructor: {
      name: "Dr. Sarah Chen",
      title: "Senior Data Scientist at Google",
      bio: "Dr. Sarah Chen is a Senior Data Scientist at Google with over 8 years of experience in machine learning and data analytics. She holds a PhD in Computer Science from Stanford University and has published numerous papers in top-tier conferences. Sarah is passionate about making data science accessible to everyone.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      experience: "8+ years",
      studentCount: 125000,
      courseCount: 12,
      rating: 4.9,
      education: [
        {
          degree: "PhD in Computer Science",
          institution: "Stanford University",
          year: "2016"
        },
        {
          degree: "MS in Statistics",
          institution: "UC Berkeley",
          year: "2012"
        }
      ],
      certifications: [
        {
          name: "Google Cloud Professional Data Engineer",
          issuer: "Google Cloud",
          year: "2023"
        },
        {
          name: "AWS Certified Machine Learning",
          issuer: "Amazon Web Services",
          year: "2022"
        }
      ],
      skills: ["Python", "Machine Learning", "Data Visualization", "Statistics", "SQL", "TensorFlow", "Pandas", "NumPy"],
      socialLinks: [
        { platform: "Linkedin", url: "https://linkedin.com/in/sarahchen" },
        { platform: "Twitter", url: "https://twitter.com/sarahchen" },
        { platform: "Github", url: "https://github.com/sarahchen" }
      ]
    },
    learningObjectives: [
      "Master Python programming fundamentals and advanced concepts",
      "Learn data manipulation and analysis using pandas and NumPy",
      "Create stunning data visualizations with matplotlib and seaborn",
      "Understand statistical concepts and apply them to real datasets",
      "Build and evaluate machine learning models using scikit-learn",
      "Work with APIs and web scraping for data collection",
      "Implement data cleaning and preprocessing techniques",
      "Develop end-to-end data science projects for your portfolio"
    ],
    prerequisites: [
      "Basic computer skills and familiarity with using a web browser",
      "No prior programming experience required - we start from the basics",
      "High school level mathematics (algebra and basic statistics helpful but not required)",
      "Access to a computer with internet connection for hands-on exercises"
    ],
    features: [
      {
        icon: "Video",
        title: "42+ Hours of Video",
        description: "Comprehensive video lectures"
      },
      {
        icon: "FileText",
        title: "15+ Projects",
        description: "Hands-on coding projects"
      },
      {
        icon: "Download",
        title: "Downloadable Resources",
        description: "Code files and datasets"
      },
      {
        icon: "Award",
        title: "Certificate",
        description: "Certificate of completion"
      },
      {
        icon: "Infinity",
        title: "Lifetime Access",
        description: "Access course materials forever"
      },
      {
        icon: "MessageSquare",
        title: "Q&A Support",
        description: "Get help from instructors"
      }
    ],
    curriculum: [
      {
        title: "Python Fundamentals",
        description: "Learn the basics of Python programming including variables, data types, control structures, and functions.",
        lessons: [
          {
            title: "Introduction to Python and Setup",
            type: "video",
            duration: 15,
            isPreview: true,
            hasQuiz: false,
            completed: false
          },
          {
            title: "Variables and Data Types",
            type: "video",
            duration: 25,
            isPreview: true,
            hasQuiz: true,
            completed: false
          },
          {
            title: "Control Structures: If, Else, Loops",
            type: "video",
            duration: 35,
            isPreview: false,
            hasQuiz: true,
            completed: false
          },
          {
            title: "Functions and Modules",
            type: "video",
            duration: 30,
            isPreview: false,
            hasQuiz: false,
            completed: false
          },
          {
            title: "Python Fundamentals Quiz",
            type: "quiz",
            duration: 10,
            isPreview: false,
            hasQuiz: true,
            completed: false
          }
        ]
      },
      {
        title: "Data Manipulation with Pandas",
        description: "Master pandas library for data manipulation, cleaning, and analysis.",
        lessons: [
          {
            title: "Introduction to Pandas",
            type: "video",
            duration: 20,
            isPreview: false,
            hasQuiz: false,
            completed: false
          },
          {
            title: "DataFrames and Series",
            type: "video",
            duration: 30,
            isPreview: false,
            hasQuiz: true,
            completed: false
          },
          {
            title: "Data Cleaning Techniques",
            type: "video",
            duration: 40,
            isPreview: false,
            hasQuiz: false,
            completed: false
          },
          {
            title: "Grouping and Aggregation",
            type: "video",
            duration: 35,
            isPreview: false,
            hasQuiz: true,
            completed: false
          },
          {
            title: "Pandas Project: Sales Data Analysis",
            type: "assignment",
            duration: 60,
            isPreview: false,
            hasQuiz: false,
            completed: false
          }
        ]
      },
      {
        title: "Data Visualization",
        description: "Create compelling visualizations using matplotlib, seaborn, and plotly.",
        lessons: [
          {
            title: "Matplotlib Basics",
            type: "video",
            duration: 25,
            isPreview: false,
            hasQuiz: false,
            completed: false
          },
          {
            title: "Advanced Plotting with Seaborn",
            type: "video",
            duration: 35,
            isPreview: false,
            hasQuiz: true,
            completed: false
          },
          {
            title: "Interactive Visualizations with Plotly",
            type: "video",
            duration: 30,
            isPreview: false,
            hasQuiz: false,
            completed: false
          },
          {
            title: "Visualization Best Practices",
            type: "video",
            duration: 20,
            isPreview: false,
            hasQuiz: false,
            completed: false
          }
        ]
      },
      {
        title: "Statistical Analysis",
        description: "Learn statistical concepts and apply them to real-world data analysis.",
        lessons: [
          {
            title: "Descriptive Statistics",
            type: "video",
            duration: 30,
            isPreview: false,
            hasQuiz: true,
            completed: false
          },
          {
            title: "Probability Distributions",
            type: "video",
            duration: 35,
            isPreview: false,
            hasQuiz: true,
            completed: false
          },
          {
            title: "Hypothesis Testing",
            type: "video",
            duration: 40,
            isPreview: false,
            hasQuiz: true,
            completed: false
          },
          {
            title: "Correlation and Regression",
            type: "video",
            duration: 45,
            isPreview: false,
            hasQuiz: false,
            completed: false
          }
        ]
      },
      {
        title: "Machine Learning Basics",
        description: "Introduction to machine learning algorithms and model building.",
        lessons: [
          {
            title: "Introduction to Machine Learning",
            type: "video",
            duration: 25,
            isPreview: false,
            hasQuiz: false,
            completed: false
          },
          {
            title: "Supervised Learning: Classification",
            type: "video",
            duration: 40,
            isPreview: false,
            hasQuiz: true,
            completed: false
          },
          {
            title: "Supervised Learning: Regression",
            type: "video",
            duration: 35,
            isPreview: false,
            hasQuiz: true,
            completed: false
          },
          {
            title: "Model Evaluation and Validation",
            type: "video",
            duration: 30,
            isPreview: false,
            hasQuiz: false,
            completed: false
          },
          {
            title: "Final Project: Predictive Model",
            type: "assignment",
            duration: 120,
            isPreview: false,
            hasQuiz: false,
            completed: false
          }
        ]
      }
    ],
    reviews: [
      {
        id: 1,
        user: {
          name: "Michael Rodriguez",
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
        },
        rating: 5,
        date: "2024-08-20",
        comment: "Excellent course! Dr. Chen explains complex concepts in a very clear and understandable way. The hands-on projects really helped me apply what I learned. I went from knowing nothing about Python to building my own data analysis projects.",
        helpfulCount: 24,
        verified: true
      },
      {
        id: 2,
        user: {
          name: "Emily Johnson",
          avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
        },
        rating: 5,
        date: "2024-08-18",
        comment: "This course exceeded my expectations. The curriculum is well-structured and the projects are challenging but doable. I particularly loved the real-world datasets we worked with. Highly recommend for anyone starting in data science.",
        helpfulCount: 18,
        verified: true
      },
      {
        id: 3,
        user: {
          name: "David Kim",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
        },
        rating: 4,
        date: "2024-08-15",
        comment: "Great course overall. The content is comprehensive and the instructor is knowledgeable. My only minor complaint is that some of the later modules could use more examples. But definitely worth the investment.",
        helpfulCount: 12,
        verified: true
      },
      {
        id: 4,
        user: {
          name: "Lisa Wang",
          avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
        },
        rating: 5,
        date: "2024-08-12",
        comment: "As someone who was completely new to programming, this course was perfect. Dr. Chen starts from the very basics and gradually builds up complexity. The support from the community and instructors is also fantastic.",
        helpfulCount: 31,
        verified: true
      },
      {
        id: 5,
        user: {
          name: "James Thompson",
          avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
        },
        rating: 4,
        date: "2024-08-10",
        comment: "Solid course with good practical examples. I appreciated the focus on real-world applications rather than just theory. The machine learning section was particularly well done. Would recommend to colleagues.",
        helpfulCount: 9,
        verified: true
      },
      {
        id: 6,
        user: {
          name: "Sarah Martinez",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
        },
        rating: 5,
        date: "2024-08-08",
        comment: "This course changed my career! I was working in marketing and wanted to transition to data science. After completing this course and the projects, I was able to land a junior data analyst position. Thank you Dr. Chen!",
        helpfulCount: 45,
        verified: true
      }
    ]
  };

  // Mock related courses
  const relatedCourses = [
    {
      id: 2,
      title: "Advanced Machine Learning with Python",
      shortDescription: "Deep dive into advanced ML algorithms and techniques for experienced practitioners.",
      category: "Machine Learning",
      level: "Advanced",
      rating: 4.7,
      reviewCount: 8934,
      enrolledCount: 23456,
      price: 129.99,
      originalPrice: 249.99,
      duration: "38h 15m",
      thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=450&fit=crop",
      instructor: {
        name: "Dr. Alex Kumar",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
      }
    },
    {
      id: 3,
      title: "SQL for Data Analysis",
      shortDescription: "Master SQL queries, database design, and data analysis techniques.",
      category: "Database",
      level: "Intermediate",
      rating: 4.6,
      reviewCount: 15678,
      enrolledCount: 34567,
      price: 69.99,
      originalPrice: 149.99,
      duration: "25h 30m",
      thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=450&fit=crop",
      instructor: {
        name: "Maria Garcia",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
      }
    },
    {
      id: 4,
      title: "Data Visualization Masterclass",
      shortDescription: "Create stunning visualizations using Tableau, Power BI, and Python libraries.",
      category: "Visualization",
      level: "Intermediate",
      rating: 4.8,
      reviewCount: 9876,
      enrolledCount: 18765,
      price: 99.99,
      originalPrice: 199.99,
      duration: "32h 45m",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop",
      instructor: {
        name: "John Smith",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
      }
    }
  ];

  // Mock instructor's other courses
  const instructorOtherCourses = [
    {
      id: 5,
      title: "Python Web Scraping for Data Collection",
      rating: 4.7,
      reviewCount: 5432,
      enrolledCount: 12345,
      price: 79.99,
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=450&fit=crop"
    },
    {
      id: 6,
      title: "Statistics for Data Science",
      rating: 4.9,
      reviewCount: 7890,
      enrolledCount: 23456,
      price: 89.99,
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop"
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'instructor', label: 'Instructor' },
    { id: 'reviews', label: 'Reviews' }
  ];

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Courses', href: '/course-catalog' },
    { label: courseData?.category, href: `/course-catalog?category=${encodeURIComponent(courseData?.category)}` },
    { label: courseData?.title }
  ];

  const handleEnroll = () => {
    // In a real app, this would handle enrollment logic
    console.log('Enrolling in course:', courseData?.title);
    setIsEnrolled(true);
    // Could redirect to payment or dashboard
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    // Smooth scroll to content section
    const element = document.getElementById('course-content');
    if (element) {
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <CourseOverview course={courseData} />;
      case 'curriculum':
        return <CourseCurriculum course={courseData} isEnrolled={isEnrolled} />;
      case 'instructor':
        return <CourseInstructor instructor={courseData?.instructor} otherCourses={instructorOtherCourses} />;
      case 'reviews':
        return <CourseReviews course={courseData} />;
      default:
        return <CourseOverview course={courseData} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Breadcrumb items={breadcrumbItems} />
      <div data-hero-section>
        <CourseHero course={courseData} onEnroll={handleEnroll} />
      </div>
      <CourseNavigation 
        activeTab={activeTab} 
        onTabChange={handleTabChange} 
        tabs={tabs} 
      />
      <main id="course-content" className="max-w-7xl mx-auto px-6 py-8">
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2">
            {renderTabContent()}
          </div>
          
          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <div className="sticky top-32 space-y-6">
              {/* Quick Stats */}
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Course Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Duration</span>
                    <span className="text-sm font-medium text-foreground">{courseData?.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Students</span>
                    <span className="text-sm font-medium text-foreground">{courseData?.enrolledCount?.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Level</span>
                    <span className="text-sm font-medium text-foreground">{courseData?.level}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Language</span>
                    <span className="text-sm font-medium text-foreground">English</span>
                  </div>
                </div>
              </div>

              {/* Share Course */}
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Share this course</h3>
                <div className="flex space-x-2">
                  <button className="flex-1 p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors">
                    <span className="text-sm font-medium">Twitter</span>
                  </button>
                  <button className="flex-1 p-2 bg-secondary/10 text-secondary rounded-lg hover:bg-secondary/20 transition-colors">
                    <span className="text-sm font-medium">LinkedIn</span>
                  </button>
                  <button className="flex-1 p-2 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 transition-colors">
                    <span className="text-sm font-medium">Copy</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <RelatedCourses courses={relatedCourses} />
      <StickyEnrollmentPanel 
        course={courseData} 
        onEnroll={handleEnroll}
        isVisible={!isEnrolled}
      />
    </div>
  );
};

export default CourseDetail;