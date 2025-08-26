import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LoginHeader = () => {
  return (
    <header className="w-full bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-primary hover:opacity-80 transition-micro">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Icon name="Zap" size={20} color="white" />
            </div>
            <span className="font-heading font-semibold text-xl text-foreground">
              Spark Learning
            </span>
          </Link>

          {/* Navigation */}
          <div className="flex items-center space-x-4">
            <Link to="/course-catalog">
              <Button variant="ghost" size="sm">
                Browse Courses
              </Button>
            </Link>
            <Link to="/user-registration">
              <Button variant="default" size="sm">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default LoginHeader;