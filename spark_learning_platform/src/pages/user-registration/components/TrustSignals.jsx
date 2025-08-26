import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustSignals = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'SSL Encrypted',
      description: 'Your data is protected with 256-bit encryption'
    },
    {
      icon: 'Lock',
      title: 'Privacy Protected',
      description: 'We never share your personal information'
    },
    {
      icon: 'Award',
      title: 'Accredited Courses',
      description: 'Industry-recognized certifications'
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'Data Scientist at Google',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face',
      quote: `Spark Learning transformed my career. The hands-on approach and real-world projects gave me the confidence to transition into data science.`
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      role: 'ML Engineer at Microsoft',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face',
      quote: `The interactive coding labs are incredible. I learned more in 3 months than I did in a year of self-study.`
    }
  ];

  const stats = [
    { number: '50K+', label: 'Students Enrolled' },
    { number: '95%', label: 'Job Placement Rate' },
    { number: '4.9/5', label: 'Average Rating' }
  ];

  return (
    <div className="space-y-8">
      {/* Security Features */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Secure & Trusted</h3>
        <div className="space-y-3">
          {securityFeatures?.map((feature, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name={feature?.icon} size={16} className="text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{feature?.title}</p>
                <p className="text-xs text-muted-foreground">{feature?.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Statistics */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Join Our Community</h3>
        <div className="grid grid-cols-3 gap-4">
          {stats?.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-xl font-bold text-primary">{stat?.number}</p>
              <p className="text-xs text-muted-foreground">{stat?.label}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Testimonials */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Student Success</h3>
        <div className="space-y-4">
          {testimonials?.map((testimonial) => (
            <div key={testimonial?.id} className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Image
                  src={testimonial?.avatar}
                  alt={testimonial?.name}
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-1 mb-2">
                    {[1, 2, 3, 4, 5]?.map((star) => (
                      <Icon key={star} name="Star" size={12} className="text-warning fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mb-2 leading-relaxed">
                    "{testimonial?.quote}"
                  </p>
                  <div>
                    <p className="text-sm font-medium text-foreground">{testimonial?.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial?.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Accreditation Badges */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Accreditations</h3>
        <div className="flex items-center justify-center space-x-4 opacity-60">
          <div className="w-16 h-8 bg-muted rounded flex items-center justify-center">
            <Icon name="Award" size={16} className="text-muted-foreground" />
          </div>
          <div className="w-16 h-8 bg-muted rounded flex items-center justify-center">
            <Icon name="Shield" size={16} className="text-muted-foreground" />
          </div>
          <div className="w-16 h-8 bg-muted rounded flex items-center justify-center">
            <Icon name="CheckCircle2" size={16} className="text-muted-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;