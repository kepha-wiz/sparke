import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CourseInstructor = ({ instructor, otherCourses = [] }) => {
  return (
    <div className="space-y-8">
      {/* Instructor Profile */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <div className="flex flex-col md:flex-row md:items-start space-y-4 md:space-y-0 md:space-x-6">
          <Image
            src={instructor?.avatar}
            alt={instructor?.name}
            className="w-24 h-24 rounded-full object-cover mx-auto md:mx-0"
          />
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-heading font-bold text-foreground mb-2">
              {instructor?.name}
            </h2>
            <p className="text-lg text-primary font-medium mb-3">{instructor?.title}</p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {instructor?.bio}
            </p>
            
            {/* Instructor Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="text-center">
                <div className="text-xl font-bold text-foreground">{instructor?.experience}</div>
                <div className="text-sm text-muted-foreground">Experience</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-foreground">{instructor?.studentCount?.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Students</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-foreground">{instructor?.courseCount}</div>
                <div className="text-sm text-muted-foreground">Courses</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-foreground">{instructor?.rating}</div>
                <div className="text-sm text-muted-foreground">Rating</div>
              </div>
            </div>

            <Button variant="outline" iconName="MessageSquare" iconPosition="left">
              Message Instructor
            </Button>
          </div>
        </div>
      </div>
      {/* Qualifications */}
      <div>
        <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
          Qualifications & Expertise
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-foreground mb-3">Education</h4>
            <div className="space-y-3">
              {instructor?.education?.map((edu, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <Icon name="GraduationCap" size={16} className="text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground text-sm">{edu?.degree}</p>
                    <p className="text-sm text-muted-foreground">{edu?.institution}</p>
                    <p className="text-xs text-muted-foreground">{edu?.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-foreground mb-3">Certifications</h4>
            <div className="space-y-3">
              {instructor?.certifications?.map((cert, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <Icon name="Award" size={16} className="text-secondary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground text-sm">{cert?.name}</p>
                    <p className="text-sm text-muted-foreground">{cert?.issuer}</p>
                    <p className="text-xs text-muted-foreground">{cert?.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Skills & Expertise */}
      <div>
        <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
          Skills & Expertise
        </h3>
        <div className="flex flex-wrap gap-2">
          {instructor?.skills?.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
      {/* Other Courses */}
      {otherCourses?.length > 0 && (
        <div>
          <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
            Other Courses by {instructor?.name}
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {otherCourses?.map((course) => (
              <div key={course?.id} className="bg-card p-4 rounded-lg border border-border hover:shadow-elevation-1 transition-shadow">
                <div className="flex space-x-4">
                  <Image
                    src={course?.thumbnail}
                    alt={course?.title}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-foreground text-sm mb-1 truncate">
                      {course?.title}
                    </h4>
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)]?.map((_, i) => (
                          <Icon
                            key={i}
                            name="Star"
                            size={12}
                            className={i < Math.floor(course?.rating) ? 'text-warning fill-current' : 'text-muted'}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {course?.rating} ({course?.reviewCount})
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">
                        ${course?.price}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {course?.enrolledCount?.toLocaleString()} students
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Contact Information */}
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5 p-6 rounded-lg border border-border">
        <h3 className="font-semibold text-foreground mb-4">Connect with {instructor?.name}</h3>
        <div className="flex flex-wrap gap-3">
          {instructor?.socialLinks?.map((link, index) => (
            <a
              key={index}
              href={link?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-3 py-2 bg-card rounded-lg border border-border hover:shadow-elevation-1 transition-shadow"
            >
              <Icon name={link?.platform} size={16} className="text-primary" />
              <span className="text-sm font-medium text-foreground">{link?.platform}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseInstructor;