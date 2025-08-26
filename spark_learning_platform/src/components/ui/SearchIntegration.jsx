import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Input from './Input';

const SearchIntegration = ({ className = '', placeholder = "Search courses...", onSearch = () => {} }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  // Mock course suggestions - in real app, this would come from API
  const mockCourses = [
    { id: 1, title: 'Python for Data Science', category: 'Programming', level: 'Beginner' },
    { id: 2, title: 'Machine Learning Fundamentals', category: 'AI/ML', level: 'Intermediate' },
    { id: 3, title: 'SQL for Data Analysis', category: 'Database', level: 'Beginner' },
    { id: 4, title: 'Deep Learning with TensorFlow', category: 'AI/ML', level: 'Advanced' },
    { id: 5, title: 'Data Visualization with D3.js', category: 'Visualization', level: 'Intermediate' },
    { id: 6, title: 'Statistics for Data Science', category: 'Mathematics', level: 'Beginner' },
    { id: 7, title: 'Big Data with Apache Spark', category: 'Big Data', level: 'Advanced' },
    { id: 8, title: 'R Programming for Analytics', category: 'Programming', level: 'Beginner' },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef?.current && !searchRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query?.trim()?.length > 0) {
      setIsLoading(true);
      // Simulate API delay
      const timer = setTimeout(() => {
        const filtered = mockCourses?.filter(course =>
          course?.title?.toLowerCase()?.includes(query?.toLowerCase()) ||
          course?.category?.toLowerCase()?.includes(query?.toLowerCase())
        )?.slice(0, 5);
        setSuggestions(filtered);
        setIsLoading(false);
        setIsOpen(true);
      }, 300);

      return () => clearTimeout(timer);
    } else {
      setSuggestions([]);
      setIsOpen(false);
      setIsLoading(false);
    }
  }, [query]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (query?.trim()) {
      performSearch(query?.trim());
    }
  };

  const performSearch = (searchQuery) => {
    onSearch(searchQuery);
    navigate(`/course-catalog?search=${encodeURIComponent(searchQuery)}`);
    setQuery('');
    setIsOpen(false);
  };

  const handleSuggestionClick = (course) => {
    navigate(`/course-detail?id=${course?.id}`);
    setQuery('');
    setIsOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e?.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'text-success';
      case 'Intermediate': return 'text-warning';
      case 'Advanced': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Input
            type="search"
            placeholder={placeholder}
            value={query}
            onChange={(e) => setQuery(e?.target?.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => query?.trim() && setIsOpen(true)}
            className="pl-10 pr-4"
            autoComplete="off"
          />
          <Icon 
            name="Search" 
            size={18} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none" 
          />
          {isLoading && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <Icon name="Loader2" size={18} className="animate-spin text-muted-foreground" />
            </div>
          )}
        </div>
      </form>
      {/* Search Suggestions Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-md shadow-elevation-2 z-50 max-h-80 overflow-y-auto">
          {suggestions?.length > 0 ? (
            <div className="py-2">
              <div className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wide border-b border-border">
                Course Suggestions
              </div>
              {suggestions?.map((course) => (
                <button
                  key={course?.id}
                  onClick={() => handleSuggestionClick(course)}
                  className="w-full px-3 py-3 text-left hover:bg-muted transition-micro focus:bg-muted focus:outline-none"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {course?.title}
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs text-muted-foreground">
                          {course?.category}
                        </span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className={`text-xs font-medium ${getLevelColor(course?.level)}`}>
                          {course?.level}
                        </span>
                      </div>
                    </div>
                    <Icon name="ArrowUpRight" size={14} className="text-muted-foreground ml-2 flex-shrink-0" />
                  </div>
                </button>
              ))}
              {query?.trim() && (
                <div className="border-t border-border">
                  <button
                    onClick={() => performSearch(query)}
                    className="w-full px-3 py-3 text-left hover:bg-muted transition-micro focus:bg-muted focus:outline-none"
                  >
                    <div className="flex items-center space-x-2">
                      <Icon name="Search" size={16} className="text-muted-foreground" />
                      <span className="text-sm text-foreground">
                        Search for "<span className="font-medium">{query}</span>"
                      </span>
                    </div>
                  </button>
                </div>
              )}
            </div>
          ) : query?.trim() && !isLoading ? (
            <div className="py-8 text-center">
              <Icon name="Search" size={24} className="text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">No courses found</p>
              <button
                onClick={() => performSearch(query)}
                className="mt-2 text-sm text-primary hover:text-primary/80 transition-micro"
              >
                Search all courses for "{query}"
              </button>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default SearchIntegration;