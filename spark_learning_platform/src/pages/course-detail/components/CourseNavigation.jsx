import React from 'react';

const CourseNavigation = ({ activeTab, onTabChange, tabs }) => {
  return (
    <div className="sticky top-16 z-30 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6">
        <nav className="flex space-x-8 overflow-x-auto scrollbar-hide">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => onTabChange(tab?.id)}
              className={`py-4 px-2 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab?.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
              }`}
            >
              {tab?.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default CourseNavigation;