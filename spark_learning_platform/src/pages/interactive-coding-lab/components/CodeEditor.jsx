import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CodeEditor = ({ 
  language = 'python',
  initialCode = '',
  onCodeChange,
  onRun,
  isRunning = false,
  fontSize = 14,
  theme = 'light'
}) => {
  const [code, setCode] = useState(initialCode);
  const [lineNumbers, setLineNumbers] = useState([1]);
  const textareaRef = useRef(null);
  const lineNumbersRef = useRef(null);

  useEffect(() => {
    setCode(initialCode);
  }, [initialCode]);

  useEffect(() => {
    const lines = code?.split('\n')?.length;
    setLineNumbers(Array.from({ length: lines }, (_, i) => i + 1));
  }, [code]);

  const handleCodeChange = (e) => {
    const newCode = e?.target?.value;
    setCode(newCode);
    onCodeChange?.(newCode);
  };

  const handleKeyDown = (e) => {
    if (e?.key === 'Tab') {
      e?.preventDefault();
      const start = e?.target?.selectionStart;
      const end = e?.target?.selectionEnd;
      const newCode = code?.substring(0, start) + '    ' + code?.substring(end);
      setCode(newCode);
      onCodeChange?.(newCode);
      
      // Set cursor position after the inserted tab
      setTimeout(() => {
        e.target.selectionStart = e.target.selectionEnd = start + 4;
      }, 0);
    }

    // Handle Ctrl+Enter for run
    if ((e?.ctrlKey || e?.metaKey) && e?.key === 'Enter') {
      e?.preventDefault();
      onRun?.(code);
    }
  };

  const handleScroll = (e) => {
    if (lineNumbersRef?.current) {
      lineNumbersRef.current.scrollTop = e?.target?.scrollTop;
    }
  };

  const getLanguageIcon = () => {
    switch (language) {
      case 'python': return 'FileCode';
      case 'r': return 'BarChart3';
      case 'sql': return 'Database';
      default: return 'Code';
    }
  };

  const getLanguageColor = () => {
    switch (language) {
      case 'python': return 'text-blue-600';
      case 'r': return 'text-purple-600';
      case 'sql': return 'text-orange-600';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="h-full flex flex-col bg-card border border-border rounded-lg overflow-hidden">
      {/* Editor Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-muted/30 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Icon name={getLanguageIcon()} size={16} className={getLanguageColor()} />
            <span className="text-sm font-medium text-foreground capitalize">{language}</span>
          </div>
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Icon name="FileText" size={12} />
            <span>{code?.split('\n')?.length} lines</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRun?.(code)}
            disabled={isRunning || !code?.trim()}
            loading={isRunning}
            iconName="Play"
            iconPosition="left"
          >
            Run Code
          </Button>
          <div className="text-xs text-muted-foreground hidden sm:block">
            Ctrl+Enter
          </div>
        </div>
      </div>
      {/* Editor Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Line Numbers */}
        <div 
          ref={lineNumbersRef}
          className="w-12 bg-muted/20 border-r border-border overflow-hidden"
          style={{ fontSize: `${fontSize}px` }}
        >
          <div className="py-3 px-2 font-mono leading-6">
            {lineNumbers?.map((num) => (
              <div
                key={num}
                className="text-right text-muted-foreground select-none"
                style={{ lineHeight: '1.5' }}
              >
                {num}
              </div>
            ))}
          </div>
        </div>

        {/* Code Input */}
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={code}
            onChange={handleCodeChange}
            onKeyDown={handleKeyDown}
            onScroll={handleScroll}
            className="w-full h-full p-3 font-mono bg-transparent text-foreground resize-none outline-none leading-6"
            style={{ fontSize: `${fontSize}px` }}
            placeholder={`Write your ${language} code here...`}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
          />
          
          {/* Syntax highlighting overlay would go here in a real implementation */}
          {code?.trim() === '' && (
            <div className="absolute top-3 left-3 pointer-events-none">
              <div className="text-muted-foreground/60 font-mono" style={{ fontSize: `${fontSize}px` }}>
                {language === 'python' && '# Start coding in Python...'}
                {language === 'r' && '# Start coding in R...'}
                {language === 'sql' && '-- Start writing SQL queries...'}
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Editor Footer */}
      <div className="flex items-center justify-between px-4 py-2 bg-muted/20 border-t border-border text-xs text-muted-foreground">
        <div className="flex items-center space-x-4">
          <span>Ln {code?.substring(0, textareaRef?.current?.selectionStart || 0)?.split('\n')?.length}</span>
          <span>Col {(textareaRef?.current?.selectionStart || 0) - code?.lastIndexOf('\n', (textareaRef?.current?.selectionStart || 0) - 1)}</span>
          <span>{code?.length} chars</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Save" size={12} />
          <span>Auto-saved</span>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;