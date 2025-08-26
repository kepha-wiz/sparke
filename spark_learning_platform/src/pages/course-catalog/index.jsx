import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import SearchIntegration from '../../components/ui/SearchIntegration';
import FilterSidebar from './components/FilterSidebar';
import FilterChips from './components/FilterChips';
import SortDropdown from './components/SortDropdown';
import CourseGrid from './components/CourseGrid';
import LoadMoreButton from './components/LoadMoreButton';

import Button from '../../components/ui/Button';

const CourseCatalog = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // State management
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [displayedCourses, setDisplayedCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popularity');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    topics: [],
    skillLevel: [],
    duration: [],
    price: [],
    languages: [],
    specializations: []
  });

  const coursesPerPage = 9;

  // Mock course data
  const mockCourses = [
    {
      id: 1,
      title: "Complete Python for Data Science Bootcamp",
      instructor: "Dr. Sarah Johnson",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop",
      duration: 45.5,
      level: "Beginner",
      rating: 4.8,
      reviewCount: 2847,
      enrolledCount: 15420,
      price: 89,
      originalPrice: 149,
      lastUpdated: "Dec 2024",
      skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Data Analysis"],
      isBestseller: true,
      isWishlisted: false,
      topics: ["data-science", "statistics"],
      languages: ["python"]
    },
    {
      id: 2,
      title: "Machine Learning A-Z: Hands-On Python & R",
      instructor: "Prof. Michael Chen",
      thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=300&fit=crop",
      duration: 42.0,
      level: "Intermediate",
      rating: 4.7,
      reviewCount: 1923,
      enrolledCount: 12350,
      price: 94,
      originalPrice: 159,
      lastUpdated: "Jan 2025",
      skills: ["Machine Learning", "Python", "R", "Scikit-learn", "TensorFlow"],
      isBestseller: true,
      isWishlisted: true,
      topics: ["machine-learning", "data-science"],
      languages: ["python", "r"]
    },
    {
      id: 3,
      title: "SQL for Data Analysis - Complete Course",
      instructor: "Jennifer Martinez",
      thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=300&fit=crop",
      duration: 18.5,
      level: "Beginner",
      rating: 4.6,
      reviewCount: 1456,
      enrolledCount: 8920,
      price: 0,
      originalPrice: null,
      lastUpdated: "Nov 2024",
      skills: ["SQL", "Database", "Data Analysis", "PostgreSQL", "MySQL"],
      isBestseller: false,
      isWishlisted: false,
      topics: ["data-science"],
      languages: ["sql"]
    },
    {
      id: 4,
      title: "Deep Learning Specialization with TensorFlow",
      instructor: "Dr. Alex Kumar",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
      duration: 65.0,
      level: "Advanced",
      rating: 4.9,
      reviewCount: 892,
      enrolledCount: 5670,
      price: 129,
      originalPrice: 199,
      lastUpdated: "Dec 2024",
      skills: ["Deep Learning", "TensorFlow", "Neural Networks", "CNN", "RNN"],
      isBestseller: false,
      isWishlisted: false,
      topics: ["deep-learning", "machine-learning"],
      languages: ["python"],
      specializations: ["computer-vision", "nlp"]
    },
    {
      id: 5,
      title: "Data Visualization with D3.js and Python",
      instructor: "Emma Thompson",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      duration: 28.0,
      level: "Intermediate",
      rating: 4.5,
      reviewCount: 1234,
      enrolledCount: 7890,
      price: 75,
      originalPrice: 125,
      lastUpdated: "Oct 2024",
      skills: ["D3.js", "Data Visualization", "JavaScript", "Python", "Matplotlib"],
      isBestseller: false,
      isWishlisted: true,
      topics: ["data-visualization"],
      languages: ["javascript", "python"]
    },
    {
      id: 6,
      title: "Statistics for Data Science and Analytics",
      instructor: "Dr. Robert Wilson",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
      duration: 35.5,
      level: "Beginner",
      rating: 4.7,
      reviewCount: 1678,
      enrolledCount: 9450,
      price: 69,
      originalPrice: 119,
      lastUpdated: "Jan 2025",
      skills: ["Statistics", "Probability", "Hypothesis Testing", "R", "Python"],
      isBestseller: true,
      isWishlisted: false,
      topics: ["statistics", "data-science"],
      languages: ["r", "python"]
    },
    {
      id: 7,
      title: "Big Data Analytics with Apache Spark",
      instructor: "David Park",
      thumbnail: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop",
      duration: 52.0,
      level: "Advanced",
      rating: 4.4,
      reviewCount: 567,
      enrolledCount: 3420,
      price: 149,
      originalPrice: 249,
      lastUpdated: "Sep 2024",
      skills: ["Apache Spark", "Big Data", "Scala", "Hadoop", "Data Engineering"],
      isBestseller: false,
      isWishlisted: false,
      topics: ["big-data"],
      languages: ["scala", "python"]
    },
    {
      id: 8,
      title: "Natural Language Processing with Python",
      instructor: "Dr. Lisa Chang",
      thumbnail: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop",
      duration: 38.0,
      level: "Intermediate",
      rating: 4.6,
      reviewCount: 1089,
      enrolledCount: 6780,
      price: 99,
      originalPrice: 169,
      lastUpdated: "Nov 2024",
      skills: ["NLP", "Python", "NLTK", "spaCy", "Text Analysis"],
      isBestseller: false,
      isWishlisted: true,
      topics: ["machine-learning"],
      languages: ["python"],
      specializations: ["nlp"]
    },
    {
      id: 9,
      title: "R Programming for Data Science",
      instructor: "Prof. James Anderson",
      thumbnail: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&h=300&fit=crop",
      duration: 32.5,
      level: "Beginner",
      rating: 4.5,
      reviewCount: 1345,
      enrolledCount: 8920,
      price: 0,
      originalPrice: null,
      lastUpdated: "Dec 2024",
      skills: ["R Programming", "ggplot2", "dplyr", "Data Analysis", "Statistics"],
      isBestseller: false,
      isWishlisted: false,
      topics: ["data-science", "statistics"],
      languages: ["r"]
    }
  ];

  // Initialize data and search params
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const searchTerm = searchParams?.get('search');
    
    if (searchTerm) {
      setSearchQuery(searchTerm);
    }

    // Simulate API call
    setTimeout(() => {
      setCourses(mockCourses);
      setLoading(false);
    }, 1000);
  }, [location?.search]);

  // Filter and sort courses
  useEffect(() => {
    let filtered = [...courses];

    // Apply search filter
    if (searchQuery?.trim()) {
      filtered = filtered?.filter(course =>
        course?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        course?.instructor?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        course?.skills?.some(skill => skill?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
      );
    }

    // Apply category filters
    Object.entries(filters)?.forEach(([category, values]) => {
      if (values?.length > 0) {
        filtered = filtered?.filter(course => {
          if (category === 'skillLevel') {
            return values?.includes(course?.level?.toLowerCase());
          }
          if (category === 'duration') {
            return values?.some(range => {
              const [min, max] = range?.split('-')?.map(v => v === '50+' ? 999 : parseInt(v));
              return course?.duration >= min && (max ? course?.duration <= max : true);
            });
          }
          if (category === 'price') {
            return values?.some(range => {
              if (range === 'free') return course?.price === 0;
              const [min, max] = range?.split('-')?.map(v => v === '100+' ? 999 : parseInt(v));
              return course?.price >= min && (max ? course?.price <= max : true);
            });
          }
          return values?.some(value => course?.[category]?.includes(value));
        });
      }
    });

    // Apply sorting
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b?.rating - a?.rating;
        case 'newest':
          return new Date(b.lastUpdated) - new Date(a.lastUpdated);
        case 'price-low':
          return a?.price - b?.price;
        case 'price-high':
          return b?.price - a?.price;
        case 'duration-short':
          return a?.duration - b?.duration;
        case 'duration-long':
          return b?.duration - a?.duration;
        default: // popularity
          return b?.enrolledCount - a?.enrolledCount;
      }
    });

    setFilteredCourses(filtered);
    setCurrentPage(1);
  }, [courses, searchQuery, filters, sortBy]);

  // Update displayed courses based on pagination
  useEffect(() => {
    const startIndex = 0;
    const endIndex = currentPage * coursesPerPage;
    setDisplayedCourses(filteredCourses?.slice(startIndex, endIndex));
  }, [filteredCourses, currentPage]);

  // Handle filter changes
  const handleFilterChange = (category, values) => {
    setFilters(prev => ({
      ...prev,
      [category]: values
    }));
  };

  const handleRemoveFilter = (category, value) => {
    setFilters(prev => ({
      ...prev,
      [category]: prev?.[category]?.filter(v => v !== value)
    }));
  };

  const handleClearAllFilters = () => {
    setFilters({
      topics: [],
      skillLevel: [],
      duration: [],
      price: [],
      languages: [],
      specializations: []
    });
  };

  const handleLoadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setCurrentPage(prev => prev + 1);
      setLoadingMore(false);
    }, 800);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    navigate(`/course-catalog${query ? `?search=${encodeURIComponent(query)}` : ''}`);
  };

  const hasActiveFilters = Object.values(filters)?.some(arr => arr?.length > 0);
  const hasMore = displayedCourses?.length < filteredCourses?.length;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Course Catalog
          </h1>
          <p className="text-muted-foreground">
            Discover comprehensive data science and statistics courses to advance your career
          </p>
        </div>

        {/* Mobile Search */}
        <div className="lg:hidden mb-6">
          <SearchIntegration
            placeholder="Search courses..."
            onSearch={handleSearch}
            className="w-full"
          />
        </div>

        <div className="flex gap-8">
          {/* Filter Sidebar */}
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearAllFilters}
            isOpen={isFilterSidebarOpen}
            onClose={() => setIsFilterSidebarOpen(false)}
            className="hidden lg:block"
          />

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Controls Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                {/* Mobile Filter Button */}
                <Button
                  variant="outline"
                  onClick={() => setIsFilterSidebarOpen(true)}
                  iconName="Filter"
                  iconPosition="left"
                  className="lg:hidden"
                >
                  Filters
                  {hasActiveFilters && (
                    <span className="ml-2 bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">
                      {Object.values(filters)?.flat()?.length}
                    </span>
                  )}
                </Button>

                {/* Results Count */}
                <div className="text-sm text-muted-foreground">
                  {loading ? (
                    <div className="h-4 w-32 bg-muted animate-pulse rounded"></div>
                  ) : (
                    `${filteredCourses?.length} course${filteredCourses?.length !== 1 ? 's' : ''} found`
                  )}
                </div>
              </div>

              {/* Sort Dropdown */}
              <SortDropdown
                sortBy={sortBy}
                onSortChange={setSortBy}
              />
            </div>

            {/* Active Filter Chips */}
            {hasActiveFilters && (
              <FilterChips
                activeFilters={filters}
                onRemoveFilter={handleRemoveFilter}
                onClearAll={handleClearAllFilters}
                className="mb-6"
              />
            )}

            {/* Course Grid */}
            <CourseGrid
              courses={displayedCourses}
              loading={loading}
              className="mb-8"
            />

            {/* Load More */}
            {!loading && filteredCourses?.length > 0 && (
              <LoadMoreButton
                onLoadMore={handleLoadMore}
                loading={loadingMore}
                hasMore={hasMore}
                currentCount={displayedCourses?.length}
                totalCount={filteredCourses?.length}
              />
            )}
          </div>
        </div>
      </div>
      {/* Mobile Filter Sidebar */}
      <FilterSidebar
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearAllFilters}
        isOpen={isFilterSidebarOpen}
        onClose={() => setIsFilterSidebarOpen(false)}
        className="lg:hidden"
      />
    </div>
  );
};

export default CourseCatalog;