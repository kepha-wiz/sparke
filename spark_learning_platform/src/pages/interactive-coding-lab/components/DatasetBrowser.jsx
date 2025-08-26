import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DatasetBrowser = ({ 
  datasets = [], 
  onDatasetSelect,
  selectedDataset = null,
  className = ''
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleDatasetClick = async (dataset) => {
    setIsLoading(true);
    onDatasetSelect?.(dataset);
    
    // Simulate loading preview data
    setTimeout(() => {
      setPreviewData({
        columns: dataset?.columns,
        rows: dataset?.sampleData,
        totalRows: dataset?.totalRows
      });
      setIsLoading(false);
    }, 500);
  };

  const getFileTypeIcon = (type) => {
    switch (type) {
      case 'csv': return 'FileSpreadsheet';
      case 'json': return 'FileCode';
      case 'xlsx': return 'FileSpreadsheet';
      case 'sql': return 'Database';
      default: return 'File';
    }
  };

  const getFileTypeColor = (type) => {
    switch (type) {
      case 'csv': return 'text-green-600';
      case 'json': return 'text-blue-600';
      case 'xlsx': return 'text-green-600';
      case 'sql': return 'text-orange-600';
      default: return 'text-muted-foreground';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-muted/20 border-b border-border">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
        >
          <Icon name={isExpanded ? 'ChevronDown' : 'ChevronRight'} size={16} />
          <Icon name="Database" size={16} />
          <span>Dataset Browser</span>
        </button>
        
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <span>{datasets?.length} datasets</span>
        </div>
      </div>
      {isExpanded && (
        <div className="max-h-80 overflow-y-auto">
          {/* Dataset List */}
          <div className="p-2 space-y-1">
            {datasets?.map((dataset) => (
              <button
                key={dataset?.id}
                onClick={() => handleDatasetClick(dataset)}
                className={`w-full p-3 rounded-lg border transition-all duration-200 text-left hover:shadow-sm ${
                  selectedDataset?.id === dataset?.id
                    ? 'border-primary bg-primary/5 ring-1 ring-primary/20' :'border-border hover:border-primary/30 hover:bg-muted/30'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <Icon 
                    name={getFileTypeIcon(dataset?.type)} 
                    size={20} 
                    className={getFileTypeColor(dataset?.type)} 
                  />
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm text-foreground mb-1">
                      {dataset?.name}
                    </h4>
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                      {dataset?.description}
                    </p>
                    
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span className="flex items-center">
                        <Icon name="Rows" size={12} className="mr-1" />
                        {dataset?.totalRows?.toLocaleString()} rows
                      </span>
                      <span className="flex items-center">
                        <Icon name="Columns" size={12} className="mr-1" />
                        {dataset?.columns?.length} cols
                      </span>
                      <span className="flex items-center">
                        <Icon name="HardDrive" size={12} className="mr-1" />
                        {formatFileSize(dataset?.size)}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Dataset Preview */}
          {selectedDataset && (
            <div className="border-t border-border bg-muted/10">
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-foreground flex items-center">
                    <Icon name="Eye" size={16} className="mr-2" />
                    Data Preview: {selectedDataset?.name}
                  </h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Download"
                    iconPosition="left"
                  >
                    Load Dataset
                  </Button>
                </div>

                {isLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Icon name="Loader2" size={24} className="animate-spin text-muted-foreground" />
                  </div>
                ) : previewData ? (
                  <div className="space-y-3">
                    {/* Column Info */}
                    <div className="flex flex-wrap gap-2">
                      {previewData?.columns?.slice(0, 6)?.map((column) => (
                        <span
                          key={column?.name}
                          className="px-2 py-1 bg-surface rounded text-xs font-mono"
                        >
                          <span className="text-foreground">{column?.name}</span>
                          <span className="text-muted-foreground ml-1">({column?.type})</span>
                        </span>
                      ))}
                      {previewData?.columns?.length > 6 && (
                        <span className="px-2 py-1 bg-muted rounded text-xs text-muted-foreground">
                          +{previewData?.columns?.length - 6} more
                        </span>
                      )}
                    </div>

                    {/* Sample Data Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="border-b border-border">
                            {previewData?.columns?.slice(0, 4)?.map((column) => (
                              <th key={column?.name} className="text-left p-2 font-medium text-foreground">
                                {column?.name}
                              </th>
                            ))}
                            {previewData?.columns?.length > 4 && (
                              <th className="text-left p-2 font-medium text-muted-foreground">...</th>
                            )}
                          </tr>
                        </thead>
                        <tbody>
                          {previewData?.rows?.slice(0, 3)?.map((row, index) => (
                            <tr key={index} className="border-b border-border/50">
                              {Object.values(row)?.slice(0, 4)?.map((value, cellIndex) => (
                                <td key={cellIndex} className="p-2 text-muted-foreground font-mono">
                                  {String(value)?.length > 20 
                                    ? String(value)?.substring(0, 20) + '...' 
                                    : String(value)
                                  }
                                </td>
                              ))}
                              {Object.values(row)?.length > 4 && (
                                <td className="p-2 text-muted-foreground">...</td>
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="text-xs text-muted-foreground text-center pt-2">
                      Showing 3 of {previewData?.totalRows?.toLocaleString()} rows
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4 text-sm text-muted-foreground">
                    Click a dataset to preview its contents
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DatasetBrowser;