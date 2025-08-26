import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ExerciseInstructions = ({ 
  exercise, 
  onHintRequest, 
  onSolutionRequest, 
  hintsUsed = 0, 
  maxHints = 3,
  solutionUnlocked = false,
  attempts = 0 
}) => {
  const [activeTab, setActiveTab] = useState('instructions');

  const tabs = [
    { id: 'instructions', label: 'Instructions', icon: 'FileText' },
    { id: 'examples', label: 'Examples', icon: 'Code' },
    { id: 'hints', label: 'Hints', icon: 'Lightbulb' },
    { id: 'solution', label: 'Solution', icon: 'Key' }
  ];

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Beginner': return 'text-success bg-success/10';
      case 'Intermediate': return 'text-warning bg-warning/10';
      case 'Advanced': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const renderInstructions = () => (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-2">{exercise?.title}</h3>
          <div className="flex items-center space-x-3 mb-4">
            <span className={`px-2 py-1 rounded-md text-xs font-medium ${getDifficultyColor(exercise?.difficulty)}`}>
              {exercise?.difficulty}
            </span>
            <span className="text-sm text-muted-foreground flex items-center">
              <Icon name="Clock" size={14} className="mr-1" />
              {exercise?.estimatedTime}
            </span>
            <span className="text-sm text-muted-foreground flex items-center">
              <Icon name="Code" size={14} className="mr-1" />
              {exercise?.language}
            </span>
          </div>
        </div>
      </div>

      <div className="prose prose-sm max-w-none">
        <div className="text-sm text-foreground leading-relaxed whitespace-pre-line">
          {exercise?.description}
        </div>
      </div>

      {exercise?.requirements && (
        <div className="bg-muted/50 rounded-lg p-4">
          <h4 className="font-medium text-foreground mb-2 flex items-center">
            <Icon name="CheckSquare" size={16} className="mr-2" />
            Requirements
          </h4>
          <ul className="space-y-1 text-sm text-muted-foreground">
            {exercise?.requirements?.map((req, index) => (
              <li key={index} className="flex items-start">
                <Icon name="ArrowRight" size={14} className="mr-2 mt-0.5 flex-shrink-0" />
                {req}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  const renderExamples = () => (
    <div className="space-y-4">
      <h4 className="font-medium text-foreground flex items-center">
        <Icon name="Play" size={16} className="mr-2" />
        Expected Output Examples
      </h4>
      {exercise?.examples?.map((example, index) => (
        <div key={index} className="border border-border rounded-lg overflow-hidden">
          <div className="bg-muted/30 px-4 py-2 border-b border-border">
            <span className="text-sm font-medium text-foreground">Example {index + 1}</span>
          </div>
          <div className="p-4 space-y-3">
            {example?.input && (
              <div>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Input:</span>
                <pre className="mt-1 text-sm bg-surface p-2 rounded border font-mono text-foreground overflow-x-auto">
                  {example?.input}
                </pre>
              </div>
            )}
            <div>
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Output:</span>
              <pre className="mt-1 text-sm bg-surface p-2 rounded border font-mono text-foreground overflow-x-auto">
                {example?.output}
              </pre>
            </div>
            {example?.explanation && (
              <div>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Explanation:</span>
                <p className="mt-1 text-sm text-muted-foreground">{example?.explanation}</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  const renderHints = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-medium text-foreground flex items-center">
          <Icon name="Lightbulb" size={16} className="mr-2" />
          Hints ({hintsUsed}/{maxHints})
        </h4>
        {hintsUsed < maxHints && (
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onHintRequest}
            iconName="Plus"
            iconPosition="left"
          >
            Get Hint
          </Button>
        )}
      </div>

      {exercise?.hints?.slice(0, hintsUsed)?.map((hint, index) => (
        <div key={index} className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-medium text-white">{index + 1}</span>
            </div>
            <p className="text-sm text-foreground">{hint}</p>
          </div>
        </div>
      ))}

      {hintsUsed === 0 && (
        <div className="text-center py-8">
          <Icon name="Lightbulb" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No hints used yet</p>
          <p className="text-xs text-muted-foreground mt-1">Click "Get Hint" when you need guidance</p>
        </div>
      )}

      {hintsUsed >= maxHints && (
        <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="AlertTriangle" size={16} className="text-warning" />
            <span className="text-sm font-medium text-warning">All hints used</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            You've used all available hints. Try to solve it on your own or unlock the solution.
          </p>
        </div>
      )}
    </div>
  );

  const renderSolution = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-medium text-foreground flex items-center">
          <Icon name="Key" size={16} className="mr-2" />
          Solution
        </h4>
        {!solutionUnlocked && attempts < 3 && (
          <span className="text-xs text-muted-foreground">
            Available after 3 attempts ({attempts}/3)
          </span>
        )}
      </div>

      {solutionUnlocked ? (
        <div className="space-y-4">
          <div className="bg-success/5 border border-success/20 rounded-lg p-4">
            <h5 className="font-medium text-success mb-2">Approach</h5>
            <p className="text-sm text-foreground">{exercise?.solution?.approach}</p>
          </div>
          
          <div className="border border-border rounded-lg overflow-hidden">
            <div className="bg-muted/30 px-4 py-2 border-b border-border">
              <span className="text-sm font-medium text-foreground">Complete Solution</span>
            </div>
            <pre className="p-4 text-sm font-mono text-foreground bg-surface overflow-x-auto">
              {exercise?.solution?.code}
            </pre>
          </div>

          {exercise?.solution?.explanation && (
            <div className="bg-muted/30 rounded-lg p-4">
              <h5 className="font-medium text-foreground mb-2">Explanation</h5>
              <p className="text-sm text-muted-foreground">{exercise?.solution?.explanation}</p>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-8">
          <Icon name="Lock" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">Solution locked</p>
          <p className="text-xs text-muted-foreground mt-1">
            {attempts < 3 
              ? `Make ${3 - attempts} more attempt${3 - attempts !== 1 ? 's' : ''} to unlock`
              : 'Click below to unlock the solution'
            }
          </p>
          {attempts >= 3 && (
            <Button 
              variant="outline" 
              size="sm" 
              className="mt-3"
              onClick={onSolutionRequest}
              iconName="Unlock"
              iconPosition="left"
            >
              Unlock Solution
            </Button>
          )}
        </div>
      )}
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'instructions': return renderInstructions();
      case 'examples': return renderExamples();
      case 'hints': return renderHints();
      case 'solution': return renderSolution();
      default: return renderInstructions();
    }
  };

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Tab Navigation */}
      <div className="border-b border-border">
        <nav className="flex space-x-0">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab?.id
                  ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
              {tab?.id === 'hints' && hintsUsed > 0 && (
                <span className="w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center">
                  {hintsUsed}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default ExerciseInstructions;