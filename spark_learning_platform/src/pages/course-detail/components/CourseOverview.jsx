import React from 'react';
import Icon from '../../../components/AppIcon';

const CourseOverview = ({ course }) => {
  return (
    <div className="space-y-8">
      {/* Course Description */}
      <div>
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Course Description
        </h2>
        <div className="prose prose-gray max-w-none">
          <p className="text-muted-foreground leading-relaxed">
            {course?.fullDescription}
          </p>
        </div>
      </div>
      {/* Learning Objectives */}
      <div>
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          What You'll Learn
        </h2>
        <div className="grid md:grid-cols-2 gap-3">
          {course?.learningObjectives?.map((objective, index) => (
            <div key={index} className="flex items-start space-x-3">
              <Icon name="CheckCircle2" size={16} className="text-success mt-0.5 flex-shrink-0" />
              <span className="text-muted-foreground text-sm">{objective}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Prerequisites */}
      <div>
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Prerequisites
        </h2>
        <div className="space-y-2">
          {course?.prerequisites?.map((prerequisite, index) => (
            <div key={index} className="flex items-start space-x-3">
              <Icon name="Circle" size={12} className="text-muted-foreground mt-1.5 flex-shrink-0" />
              <span className="text-muted-foreground text-sm">{prerequisite}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Course Features */}
      <div>
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Course Features
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {course?.features?.map((feature, index) => (
            <div key={index} className="flex items-center space-x-3 p-4 bg-card rounded-lg border border-border">
              <Icon name={feature?.icon} size={20} className="text-primary" />
              <div>
                <h3 className="font-medium text-foreground text-sm">{feature?.title}</h3>
                <p className="text-xs text-muted-foreground">{feature?.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Certificate Information */}
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5 p-6 rounded-lg border border-border">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name="Award" size={24} className="text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-2">Certificate of Completion</h3>
            <p className="text-muted-foreground text-sm mb-3">
              Earn a certificate upon successful completion of this course. Share it on your LinkedIn profile, resume, or portfolio to showcase your new skills.
            </p>
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="Download" size={12} />
                <span>Downloadable PDF</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Share2" size={12} />
                <span>Shareable link</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Verified" size={12} />
                <span>Verified credential</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseOverview;