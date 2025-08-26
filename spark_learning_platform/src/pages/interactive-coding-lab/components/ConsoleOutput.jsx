import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConsoleOutput = ({ 
  output = [], 
  isRunning = false, 
  onClear,
  testResults = null 
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const outputRef = useRef(null);

  useEffect(() => {
    if (outputRef?.current) {
      outputRef.current.scrollTop = outputRef?.current?.scrollHeight;
    }
  }, [output]);

  const getOutputTypeIcon = (type) => {
    switch (type) {
      case 'success': return 'CheckCircle';
      case 'error': return 'XCircle';
      case 'warning': return 'AlertTriangle';
      case 'info': return 'Info';
      default: return 'Terminal';
    }
  };

  const getOutputTypeColor = (type) => {
    switch (type) {
      case 'success': return 'text-success';
      case 'error': return 'text-error';
      case 'warning': return 'text-warning';
      case 'info': return 'text-primary';
      default: return 'text-foreground';
    }
  };

  const renderTestResults = () => {
    if (!testResults) return null;

    return (
      <div className="border-b border-border p-4 bg-muted/20">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium text-foreground flex items-center">
            <Icon name="TestTube" size={16} className="mr-2" />
            Test Results
          </h4>
          <div className="flex items-center space-x-2">
            <span className={`text-sm font-medium ${testResults?.passed ? 'text-success' : 'text-error'}`}>
              {testResults?.passedCount}/{testResults?.totalCount} passed
            </span>
            {testResults?.passed && (
              <Icon name="CheckCircle" size={16} className="text-success" />
            )}
          </div>
        </div>
        <div className="space-y-2">
          {testResults?.tests?.map((test, index) => (
            <div 
              key={index}
              className={`flex items-start space-x-3 p-3 rounded-lg ${
                test?.passed ? 'bg-success/10 border border-success/20' : 'bg-error/10 border border-error/20'
              }`}
            >
              <Icon 
                name={test?.passed ? 'Check' : 'X'} 
                size={16} 
                className={test?.passed ? 'text-success' : 'text-error'} 
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{test?.name}</p>
                {test?.message && (
                  <p className="text-xs text-muted-foreground mt-1">{test?.message}</p>
                )}
                {test?.expected && test?.actual && (
                  <div className="mt-2 space-y-1">
                    <div className="text-xs">
                      <span className="text-muted-foreground">Expected: </span>
                      <code className="bg-surface px-1 py-0.5 rounded text-foreground">{test?.expected}</code>
                    </div>
                    <div className="text-xs">
                      <span className="text-muted-foreground">Actual: </span>
                      <code className="bg-surface px-1 py-0.5 rounded text-foreground">{test?.actual}</code>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-card border border-border rounded-lg overflow-hidden">
      {/* Console Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-muted/30 border-b border-border">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            <Icon name={isExpanded ? 'ChevronDown' : 'ChevronRight'} size={16} />
            <Icon name="Terminal" size={16} />
            <span>Console Output</span>
          </button>
          {isRunning && (
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <Icon name="Loader2" size={12} className="animate-spin" />
              <span>Running...</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            disabled={output?.length === 0}
            iconName="Trash2"
          >
            Clear
          </Button>
        </div>
      </div>
      {isExpanded && (
        <>
          {/* Test Results */}
          {renderTestResults()}

          {/* Console Output */}
          <div 
            ref={outputRef}
            className="flex-1 overflow-y-auto p-4 font-mono text-sm bg-surface/50"
          >
            {output?.length === 0 && !isRunning ? (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                <div className="text-center">
                  <Icon name="Terminal" size={32} className="mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No output yet</p>
                  <p className="text-xs mt-1">Run your code to see results here</p>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                {output?.map((item, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <Icon 
                      name={getOutputTypeIcon(item?.type)} 
                      size={14} 
                      className={`${getOutputTypeColor(item?.type)} mt-0.5 flex-shrink-0`} 
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-xs text-muted-foreground">
                          {new Date(item.timestamp)?.toLocaleTimeString()}
                        </span>
                        {item?.type !== 'output' && (
                          <span className={`text-xs font-medium uppercase ${getOutputTypeColor(item?.type)}`}>
                            {item?.type}
                          </span>
                        )}
                      </div>
                      <pre className={`text-sm whitespace-pre-wrap break-words ${getOutputTypeColor(item?.type)}`}>
                        {item?.content}
                      </pre>
                    </div>
                  </div>
                ))}
                
                {isRunning && (
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Icon name="Loader2" size={14} className="animate-spin" />
                    <span className="text-sm">Executing code...</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default ConsoleOutput;