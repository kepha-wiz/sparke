import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      text: 'SSL Secured',
      description: '256-bit encryption'
    },
    {
      icon: 'Lock',
      text: 'Privacy Protected',
      description: 'GDPR compliant'
    },
    {
      icon: 'CheckCircle2',
      text: 'Verified Platform',
      description: 'Trusted by 50,000+ learners'
    }
  ];

  return (
    <div className="w-full max-w-md mx-auto mt-8">
      <div className="bg-muted/30 rounded-lg p-6">
        <div className="text-center mb-4">
          <h3 className="text-sm font-medium text-foreground mb-1">
            Your Security Matters
          </h3>
          <p className="text-xs text-muted-foreground">
            We protect your data with industry-standard security
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {securityFeatures?.map((feature, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name={feature?.icon} size={14} className="text-success" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">
                  {feature?.text}
                </p>
                <p className="text-xs text-muted-foreground">
                  {feature?.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
            <span className="flex items-center space-x-1">
              <Icon name="Users" size={12} />
              <span>50,000+ Students</span>
            </span>
            <span className="flex items-center space-x-1">
              <Icon name="Star" size={12} />
              <span>4.9/5 Rating</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityBadges;