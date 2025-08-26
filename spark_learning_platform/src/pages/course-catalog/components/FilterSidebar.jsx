import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  isOpen, 
  onClose,
  className = '' 
}) => {
  const [expandedSections, setExpandedSections] = useState({
    topics: true,
    skillLevel: true,
    duration: true,
    price: true,
    languages: false,
    specializations: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev?.[section]
    }));
  };

  const handleFilterChange = (category, value, checked) => {
    const currentValues = filters?.[category] || [];
    const newValues = checked 
      ? [...currentValues, value]
      : currentValues?.filter(v => v !== value);
    
    onFilterChange(category, newValues);
  };

  const filterSections = [
    {
      key: 'topics',
      title: 'Topics',
      options: [
        { value: 'data-science', label: 'Data Science', count: 45 },
        { value: 'machine-learning', label: 'Machine Learning', count: 32 },
        { value: 'statistics', label: 'Statistics', count: 28 },
        { value: 'data-visualization', label: 'Data Visualization', count: 24 },
        { value: 'big-data', label: 'Big Data', count: 18 },
        { value: 'deep-learning', label: 'Deep Learning', count: 15 }
      ]
    },
    {
      key: 'skillLevel',
      title: 'Skill Level',
      options: [
        { value: 'beginner', label: 'Beginner', count: 38 },
        { value: 'intermediate', label: 'Intermediate', count: 42 },
        { value: 'advanced', label: 'Advanced', count: 25 }
      ]
    },
    {
      key: 'duration',
      title: 'Duration',
      options: [
        { value: '0-5', label: 'Under 5 hours', count: 22 },
        { value: '5-20', label: '5-20 hours', count: 35 },
        { value: '20-50', label: '20-50 hours', count: 28 },
        { value: '50+', label: '50+ hours', count: 20 }
      ]
    },
    {
      key: 'price',
      title: 'Price',
      options: [
        { value: 'free', label: 'Free', count: 18 },
        { value: '0-50', label: '$0 - $50', count: 25 },
        { value: '50-100', label: '$50 - $100', count: 32 },
        { value: '100+', label: '$100+', count: 30 }
      ]
    },
    {
      key: 'languages',
      title: 'Programming Languages',
      options: [
        { value: 'python', label: 'Python', count: 68 },
        { value: 'r', label: 'R', count: 42 },
        { value: 'sql', label: 'SQL', count: 55 },
        { value: 'javascript', label: 'JavaScript', count: 28 },
        { value: 'scala', label: 'Scala', count: 15 }
      ]
    },
    {
      key: 'specializations',
      title: 'Specializations',
      options: [
        { value: 'nlp', label: 'Natural Language Processing', count: 22 },
        { value: 'computer-vision', label: 'Computer Vision', count: 18 },
        { value: 'time-series', label: 'Time Series Analysis', count: 16 },
        { value: 'recommendation', label: 'Recommendation Systems', count: 12 },
        { value: 'reinforcement', label: 'Reinforcement Learning', count: 10 }
      ]
    }
  ];

  const activeFiltersCount = Object.values(filters)?.flat()?.length;

  const FilterSection = ({ section }) => {
    const isExpanded = expandedSections?.[section?.key];
    
    return (
      <div className="border-b border-border pb-6 mb-6 last:border-b-0 last:pb-0 last:mb-0">
        <button
          onClick={() => toggleSection(section?.key)}
          className="flex items-center justify-between w-full text-left mb-4 hover:text-primary transition-micro"
        >
          <h3 className="font-medium text-foreground">{section?.title}</h3>
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={16} 
            className="text-muted-foreground" 
          />
        </button>
        {isExpanded && (
          <div className="space-y-3">
            {section?.options?.map((option) => (
              <div key={option?.value} className="flex items-center justify-between">
                <Checkbox
                  label={option?.label}
                  checked={(filters?.[section?.key] || [])?.includes(option?.value)}
                  onChange={(e) => handleFilterChange(section?.key, option?.value, e?.target?.checked)}
                  size="sm"
                />
                <span className="text-xs text-muted-foreground">
                  {option?.count}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      {/* Sidebar */}
      <div className={`
        fixed lg:sticky top-16 left-0 h-[calc(100vh-4rem)] w-80 bg-card border-r border-border z-50
        transform transition-transform duration-300 ease-in-out lg:transform-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${className}
      `}>
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center space-x-2">
              <Icon name="Filter" size={20} className="text-primary" />
              <h2 className="font-semibold text-foreground">Filters</h2>
              {activeFiltersCount > 0 && (
                <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              {activeFiltersCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClearFilters}
                  className="text-xs"
                >
                  Clear All
                </Button>
              )}
              <button
                onClick={onClose}
                className="lg:hidden p-1 hover:bg-muted rounded-md transition-micro"
              >
                <Icon name="X" size={20} />
              </button>
            </div>
          </div>

          {/* Filter Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              {filterSections?.map((section) => (
                <FilterSection key={section?.key} section={section} />
              ))}
            </div>
          </div>

          {/* Mobile Apply Button */}
          <div className="lg:hidden p-6 border-t border-border">
            <Button
              variant="default"
              fullWidth
              onClick={onClose}
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;