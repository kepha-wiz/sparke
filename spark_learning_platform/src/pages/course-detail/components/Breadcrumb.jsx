import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Breadcrumb = ({ items }) => {
  return (
    <nav className="bg-muted/30 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <ol className="flex items-center space-x-2 text-sm">
          {items?.map((item, index) => (
            <li key={index} className="flex items-center">
              {index > 0 && (
                <Icon name="ChevronRight" size={14} className="text-muted-foreground mx-2" />
              )}
              {item?.href ? (
                <Link
                  to={item?.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item?.label}
                </Link>
              ) : (
                <span className="text-foreground font-medium">{item?.label}</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumb;