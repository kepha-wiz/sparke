import React from 'react';
import Icon from '../../../components/AppIcon';

const FilterChips = ({ activeFilters, onRemoveFilter, onClearAll, className = '' }) => {
  const getFilterLabel = (category, value) => {
    const labels = {
      topics: {
        'data-science': 'Data Science',
        'machine-learning': 'Machine Learning',
        'statistics': 'Statistics',
        'data-visualization': 'Data Visualization',
        'big-data': 'Big Data',
        'deep-learning': 'Deep Learning'
      },
      skillLevel: {
        'beginner': 'Beginner',
        'intermediate': 'Intermediate',
        'advanced': 'Advanced'
      },
      duration: {
        '0-5': 'Under 5 hours',
        '5-20': '5-20 hours',
        '20-50': '20-50 hours',
        '50+': '50+ hours'
      },
      price: {
        'free': 'Free',
        '0-50': '$0 - $50',
        '50-100': '$50 - $100',
        '100+': '$100+'
      },
      languages: {
        'python': 'Python',
        'r': 'R',
        'sql': 'SQL',
        'javascript': 'JavaScript',
        'scala': 'Scala'
      },
      specializations: {
        'nlp': 'NLP',
        'computer-vision': 'Computer Vision',
        'time-series': 'Time Series',
        'recommendation': 'Recommendation Systems',
        'reinforcement': 'Reinforcement Learning'
      }
    };

    return labels?.[category]?.[value] || value;
  };

  const getAllActiveFilters = () => {
    const allFilters = [];
    Object.entries(activeFilters)?.forEach(([category, values]) => {
      if (Array.isArray(values)) {
        values?.forEach(value => {
          allFilters?.push({ category, value, label: getFilterLabel(category, value) });
        });
      }
    });
    return allFilters;
  };

  const allActiveFilters = getAllActiveFilters();

  if (allActiveFilters?.length === 0) {
    return null;
  }

  return (
    <div className={`flex items-center gap-2 flex-wrap ${className}`}>
      <span className="text-sm font-medium text-muted-foreground">
        Active filters:
      </span>
      {allActiveFilters?.map((filter, index) => (
        <div
          key={`${filter?.category}-${filter?.value}-${index}`}
          className="flex items-center space-x-1 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1 text-sm"
        >
          <span>{filter?.label}</span>
          <button
            onClick={() => onRemoveFilter(filter?.category, filter?.value)}
            className="hover:bg-primary/20 rounded-full p-0.5 transition-micro"
            aria-label={`Remove ${filter?.label} filter`}
          >
            <Icon name="X" size={12} />
          </button>
        </div>
      ))}
      {allActiveFilters?.length > 1 && (
        <button
          onClick={onClearAll}
          className="text-sm text-muted-foreground hover:text-foreground underline transition-micro"
        >
          Clear all
        </button>
      )}
    </div>
  );
};

export default FilterChips;