import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionsPanel = ({ quickActions }) => {
  const actionIcons = {
    bookmarks: 'Bookmark',
    downloads: 'Download',
    discussions: 'MessageCircle',
    assignments: 'FileText',
    calendar: 'Calendar',
    resources: 'FolderOpen',
    lab: 'Code',
    certificates: 'Award'
  };

  const actionColors = {
    bookmarks: 'text-primary bg-primary/10 hover:bg-primary/20',
    downloads: 'text-secondary bg-secondary/10 hover:bg-secondary/20',
    discussions: 'text-accent bg-accent/10 hover:bg-accent/20',
    assignments: 'text-warning bg-warning/10 hover:bg-warning/20',
    calendar: 'text-success bg-success/10 hover:bg-success/20',
    resources: 'text-muted-foreground bg-muted hover:bg-muted/80',
    lab: 'text-primary bg-primary/10 hover:bg-primary/20',
    certificates: 'text-warning bg-warning/10 hover:bg-warning/20'
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Quick Actions</h2>
        <Icon name="Zap" size={20} className="text-primary" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4">
        {quickActions?.map((action) => (
          <Link
            key={action?.id}
            to={action?.link}
            className={`p-4 rounded-lg border border-border transition-all duration-200 hover:shadow-elevation-1 ${actionColors?.[action?.type] || 'text-muted-foreground bg-muted hover:bg-muted/80'}`}
          >
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-current/10 flex items-center justify-center mx-auto">
                <Icon name={actionIcons?.[action?.type] || 'Circle'} size={20} />
              </div>
              <div>
                <h3 className="font-medium text-sm">{action?.title}</h3>
                {action?.count && (
                  <p className="text-xs opacity-80">{action?.count} items</p>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <Icon name="Bell" size={16} className="text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">New Discussion Reply</p>
                <p className="text-xs text-muted-foreground">Python Basics - Chapter 3</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" iconName="ArrowRight" />
          </div>

          <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-warning/10 rounded-full flex items-center justify-center">
                <Icon name="Clock" size={16} className="text-warning" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Assignment Due Tomorrow</p>
                <p className="text-xs text-muted-foreground">Data Analysis Project</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" iconName="ArrowRight" />
          </div>

          <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                <Icon name="Award" size={16} className="text-success" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Certificate Ready</p>
                <p className="text-xs text-muted-foreground">SQL Fundamentals</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" iconName="Download" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActionsPanel;