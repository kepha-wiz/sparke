import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SortDropdown = ({ sortBy, onSortChange, className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const sortOptions = [
    { value: 'popularity', label: 'Most Popular', icon: 'TrendingUp' },
    { value: 'rating', label: 'Highest Rated', icon: 'Star' },
    { value: 'newest', label: 'Newest First', icon: 'Clock' },
    { value: 'price-low', label: 'Price: Low to High', icon: 'ArrowUp' },
    { value: 'price-high', label: 'Price: High to Low', icon: 'ArrowDown' },
    { value: 'duration-short', label: 'Duration: Short to Long', icon: 'Timer' },
    { value: 'duration-long', label: 'Duration: Long to Short', icon: 'Timer' }
  ];

  const currentSort = sortOptions?.find(option => option?.value === sortBy) || sortOptions?.[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSortSelect = (value) => {
    onSortChange(value);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-md hover:bg-muted transition-micro min-w-[180px] justify-between"
      >
        <div className="flex items-center space-x-2">
          <Icon name={currentSort?.icon} size={16} className="text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">
            {currentSort?.label}
          </span>
        </div>
        <Icon 
          name={isOpen ? "ChevronUp" : "ChevronDown"} 
          size={16} 
          className="text-muted-foreground" 
        />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-md shadow-elevation-2 z-50 py-2">
          {sortOptions?.map((option) => (
            <button
              key={option?.value}
              onClick={() => handleSortSelect(option?.value)}
              className={`w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-muted transition-micro ${
                sortBy === option?.value ? 'bg-primary/10 text-primary' : 'text-foreground'
              }`}
            >
              <Icon 
                name={option?.icon} 
                size={16} 
                className={sortBy === option?.value ? 'text-primary' : 'text-muted-foreground'} 
              />
              <span className="text-sm">{option?.label}</span>
              {sortBy === option?.value && (
                <Icon name="Check" size={16} className="text-primary ml-auto" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SortDropdown;