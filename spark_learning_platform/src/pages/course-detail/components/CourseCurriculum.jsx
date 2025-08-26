import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CourseCurriculum = ({ course, isEnrolled = false }) => {
  const [expandedModules, setExpandedModules] = useState(new Set([0])); // First module expanded by default

  const toggleModule = (moduleIndex) => {
    const newExpanded = new Set(expandedModules);
    if (newExpanded?.has(moduleIndex)) {
      newExpanded?.delete(moduleIndex);
    } else {
      newExpanded?.add(moduleIndex);
    }
    setExpandedModules(newExpanded);
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const getTotalModuleDuration = (module) => {
    return module.lessons?.reduce((total, lesson) => total + lesson?.duration, 0);
  };

  const getCompletedLessons = (module) => {
    return module.lessons?.filter(lesson => lesson?.completed)?.length;
  };

  return (
    <div className="space-y-6">
      {/* Course Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card p-4 rounded-lg border border-border text-center">
          <div className="text-2xl font-bold text-primary mb-1">
            {course?.curriculum?.length}
          </div>
          <div className="text-sm text-muted-foreground">Modules</div>
        </div>
        <div className="bg-card p-4 rounded-lg border border-border text-center">
          <div className="text-2xl font-bold text-secondary mb-1">
            {course?.curriculum?.reduce((total, module) => total + module.lessons?.length, 0)}
          </div>
          <div className="text-sm text-muted-foreground">Lessons</div>
        </div>
        <div className="bg-card p-4 rounded-lg border border-border text-center">
          <div className="text-2xl font-bold text-warning mb-1">
            {course?.totalDuration}
          </div>
          <div className="text-sm text-muted-foreground">Total Time</div>
        </div>
        <div className="bg-card p-4 rounded-lg border border-border text-center">
          <div className="text-2xl font-bold text-accent mb-1">
            {course?.curriculum?.reduce((total, module) => 
              total + module.lessons?.filter(lesson => lesson?.hasQuiz)?.length, 0
            )}
          </div>
          <div className="text-sm text-muted-foreground">Quizzes</div>
        </div>
      </div>
      {/* Curriculum Modules */}
      <div className="space-y-4">
        {course?.curriculum?.map((module, moduleIndex) => (
          <div key={moduleIndex} className="bg-card rounded-lg border border-border overflow-hidden">
            {/* Module Header */}
            <button
              onClick={() => toggleModule(moduleIndex)}
              className="w-full p-4 text-left hover:bg-muted transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Icon
                    name={expandedModules?.has(moduleIndex) ? "ChevronDown" : "ChevronRight"}
                    size={16}
                    className="text-muted-foreground"
                  />
                  <div>
                    <h3 className="font-medium text-foreground">
                      Module {moduleIndex + 1}: {module.title}
                    </h3>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-muted-foreground">
                      <span>{module.lessons?.length} lessons</span>
                      <span>{formatDuration(getTotalModuleDuration(module))}</span>
                      {isEnrolled && (
                        <span className="text-success">
                          {getCompletedLessons(module)}/{module.lessons?.length} completed
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {isEnrolled && (
                    <div className="w-16 bg-muted rounded-full h-2">
                      <div
                        className="bg-success h-2 rounded-full transition-all"
                        style={{
                          width: `${(getCompletedLessons(module) / module.lessons?.length) * 100}%`
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </button>

            {/* Module Content */}
            {expandedModules?.has(moduleIndex) && (
              <div className="border-t border-border">
                <div className="p-4 bg-muted/30">
                  <p className="text-sm text-muted-foreground">{module.description}</p>
                </div>
                <div className="divide-y divide-border">
                  {module.lessons?.map((lesson, lessonIndex) => (
                    <div key={lessonIndex} className="p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="flex-shrink-0">
                            {lesson?.completed ? (
                              <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center">
                                <Icon name="Check" size={12} color="white" />
                              </div>
                            ) : lesson?.type === 'video' ? (
                              <Icon name="Play" size={16} className="text-primary" />
                            ) : lesson?.type === 'quiz' ? (
                              <Icon name="HelpCircle" size={16} className="text-warning" />
                            ) : lesson?.type === 'assignment' ? (
                              <Icon name="FileText" size={16} className="text-secondary" />
                            ) : (
                              <Icon name="BookOpen" size={16} className="text-muted-foreground" />
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-foreground text-sm">
                              {lesson?.title}
                            </h4>
                            <div className="flex items-center space-x-3 mt-1">
                              <span className="text-xs text-muted-foreground">
                                {formatDuration(lesson?.duration)}
                              </span>
                              {lesson?.hasQuiz && (
                                <span className="text-xs bg-warning/10 text-warning px-2 py-0.5 rounded">
                                  Quiz
                                </span>
                              )}
                              {lesson?.isPreview && (
                                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                                  Preview
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {lesson?.isPreview || isEnrolled ? (
                            <button className="text-primary hover:text-primary/80 transition-colors">
                              <Icon name="Play" size={16} />
                            </button>
                          ) : (
                            <Icon name="Lock" size={16} className="text-muted-foreground" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Course Resources */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <h3 className="font-semibold text-foreground mb-4">Course Resources</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
            <Icon name="Download" size={20} className="text-primary" />
            <div>
              <h4 className="font-medium text-foreground text-sm">Downloadable Resources</h4>
              <p className="text-xs text-muted-foreground">PDFs, datasets, and code files</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
            <Icon name="MessageSquare" size={20} className="text-secondary" />
            <div>
              <h4 className="font-medium text-foreground text-sm">Discussion Forum</h4>
              <p className="text-xs text-muted-foreground">Ask questions and get help</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCurriculum;