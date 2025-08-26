import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ExerciseInstructions from './components/ExerciseInstructions';
import CodeEditor from './components/CodeEditor';
import ConsoleOutput from './components/ConsoleOutput';
import ExerciseProgressSidebar from './components/ExerciseProgressSidebar';
import DatasetBrowser from './components/DatasetBrowser';

const InteractiveCodingLab = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [currentExerciseId, setCurrentExerciseId] = useState(1);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [solutionUnlocked, setSolutionUnlocked] = useState(false);
  const [testResults, setTestResults] = useState(null);
  const [selectedDataset, setSelectedDataset] = useState(null);
  const [isMobileView, setIsMobileView] = useState(false);
  const [activeTab, setActiveTab] = useState('instructions');

  // Mock exercises data
  const exercises = [
    {
      id: 1,
      title: "Data Cleaning with Pandas",
      difficulty: "Beginner",
      language: "python",
      estimatedTime: "15 min",
      description: `Clean and preprocess a customer dataset by handling missing values, removing duplicates, and standardizing data formats.\n\nYou'll work with a CSV file containing customer information with various data quality issues that need to be addressed before analysis.`,
      requirements: [
        "Remove rows with missing customer IDs",
        "Fill missing email addresses with 'unknown@domain.com'",
        "Remove duplicate entries based on customer ID",
        "Standardize phone number format to (XXX) XXX-XXXX",
        "Convert all email addresses to lowercase"
      ],
      examples: [
        {
          input: "df = pd.read_csv('customers.csv')\nprint(df.head())",
          output: `   customer_id        name           email    phone
0          1.0   John Doe    JOHN@EMAIL.COM  555-1234
1          2.0   Jane Smith             NaN  5551234567
2          NaN   Bob Wilson   bob@email.com  (555) 123-4567
3          2.0   Jane Smith  jane@email.com  555.123.4567
4          3.0   Alice Brown alice@email.com  555-987-6543`,
          explanation: "The dataset contains missing values, duplicates, and inconsistent formatting"
        }
      ],
      hints: [
        "Use pandas.dropna() to remove rows with missing customer IDs",
        "Use fillna() method to replace missing email addresses",
        "The drop_duplicates() method can help remove duplicate entries"
      ],
      solution: {
        approach: "Use pandas methods to systematically clean each data quality issue",
        code: `import pandas as pd
import re

# Load the dataset
df = pd.read_csv('customers.csv')

# Remove rows with missing customer IDs
df = df.dropna(subset=['customer_id'])

# Fill missing email addresses
df['email'] = df['email'].fillna('unknown@domain.com')

# Remove duplicates based on customer ID
df = df.drop_duplicates(subset=['customer_id'])

# Standardize phone numbers
def format_phone(phone):
    if pd.isna(phone):
        return phone
    # Extract digits only
    digits = re.sub(r'\\D', '', str(phone))
    if len(digits) == 10:
        return f"({digits[:3]}) {digits[3:6]}-{digits[6:]}"
    return phone

df['phone'] = df['phone'].apply(format_phone)

# Convert emails to lowercase
df['email'] = df['email'].str.lower()

print("Cleaned dataset:")
print(df.head())`,
        explanation: "This solution addresses each requirement systematically using pandas methods for data cleaning"
      }
    },
    {
      id: 2,
      title: "Statistical Analysis with R",
      difficulty: "Intermediate",
      language: "r",
      estimatedTime: "20 min",
      description: `Perform descriptive statistical analysis on a sales dataset using R.\n\nCalculate summary statistics, create visualizations, and identify patterns in the sales data to provide business insights.`,
      requirements: [
        "Calculate mean, median, and standard deviation for sales amounts",
        "Create a histogram of sales distribution",
        "Identify top 5 products by total sales",
        "Calculate correlation between price and quantity sold",
        "Generate a summary report with key findings"
      ],
      examples: [
        {
          input: "head(sales_data)",
          output: `  product_id product_name price quantity sales_amount
1          1    Product A  25.99       10       259.90
2          2    Product B  15.50       25       387.50
3          3    Product C  45.00        5       225.00
4          4    Product D  12.99       30       389.70
5          5    Product E  89.99        2       179.98`,
          explanation: "Sample sales data with product information and sales metrics"
        }
      ],
      hints: [
        "Use summary() function to get basic statistics",
        "The hist() function creates histograms in R",
        "Use aggregate() to group data by product"
      ],
      solution: {
        approach: "Use R\'s built-in statistical functions and visualization capabilities",
        code: `# Load necessary libraries
library(ggplot2)

# Load the sales data
sales_data <- read.csv("sales_data.csv")

# Calculate summary statistics
cat("Summary Statistics for Sales Amount:\\n")
print(summary(sales_data$sales_amount))

# Calculate mean, median, standard deviation
mean_sales <- mean(sales_data$sales_amount)
median_sales <- median(sales_data$sales_amount)
sd_sales <- sd(sales_data$sales_amount)

cat("\\nDetailed Statistics:\\n")
cat("Mean:", mean_sales, "\\n")
cat("Median:", median_sales, "\\n")
cat("Standard Deviation:", sd_sales, "\\n")

# Create histogram
hist(sales_data$sales_amount, 
     main="Distribution of Sales Amounts",
     xlab="Sales Amount",
     col="lightblue",
     breaks=20)

# Top 5 products by total sales
top_products <- aggregate(sales_amount ~ product_name, 
                         data=sales_data, 
                         sum)
top_products <- top_products[order(-top_products$sales_amount),]
cat("\\nTop 5 Products by Total Sales:\\n")
print(head(top_products, 5))

# Correlation between price and quantity
correlation <- cor(sales_data$price, sales_data$quantity)
cat("\\nCorrelation between Price and Quantity:", correlation, "\\n")`,
        explanation: "This solution provides comprehensive statistical analysis using R's built-in functions"
      }
    },
    {
      id: 3,
      title: "SQL Data Aggregation",
      difficulty: "Advanced",language: "sql",estimatedTime: "25 min",
      description: `Write complex SQL queries to analyze customer order patterns and generate business insights.\n\nWork with multiple tables to create comprehensive reports on customer behavior, product performance, and sales trends.`,
      requirements: [
        "Calculate total revenue by month for the last year","Find customers with orders above average order value","Identify products with declining sales trends","Create a customer segmentation based on purchase behavior","Generate a comprehensive sales report with rankings"
      ],
      examples: [
        {
          input: "SELECT * FROM orders LIMIT 5;",output: `order_id | customer_id | order_date | total_amount---------|-------------|------------|-------------1001 | 501 | 2024-01-15 | 125.501002 | 502 | 2024-01-16 | 89.991003 | 503 | 2024-01-17 | 234.751004 | 501 | 2024-01-18 | 67.251005 | 504 | 2024-01-19 | 156.80`,explanation: "Sample order data showing customer purchases over time"
        }
      ],
      hints: [
        "Use DATE_TRUNC or EXTRACT functions for monthly aggregation","Subqueries can help calculate average order values","Window functions like LAG() can help identify trends"
      ],
      solution: {
        approach: "Use advanced SQL features including window functions, CTEs, and complex joins",
        code: `-- Monthly revenue for the last year
WITH monthly_revenue AS (
  SELECT 
    DATE_TRUNC('month', order_date) as month,
    SUM(total_amount) as revenue
  FROM orders 
  WHERE order_date >= CURRENT_DATE - INTERVAL '1 year' GROUP BY DATE_TRUNC('month', order_date)
  ORDER BY month
)
SELECT 
  month,
  revenue,
  LAG(revenue) OVER (ORDER BY month) as prev_month_revenue,
  ROUND(((revenue - LAG(revenue) OVER (ORDER BY month)) / 
         LAG(revenue) OVER (ORDER BY month)) * 100, 2) as growth_rate
FROM monthly_revenue;

-- Customers with above-average orders
WITH avg_order AS (
  SELECT AVG(total_amount) as avg_amount FROM orders
)
SELECT DISTINCT
  c.customer_id,
  c.customer_name,
  COUNT(o.order_id) as order_count,
  AVG(o.total_amount) as avg_order_value
FROM customers c
JOIN orders o ON c.customer_id = o.customer_id
CROSS JOIN avg_order a
WHERE o.total_amount > a.avg_amount
GROUP BY c.customer_id, c.customer_name
ORDER BY avg_order_value DESC;

-- Customer segmentation
SELECT 
  customer_id,
  CASE 
    WHEN total_spent > 1000 AND order_count > 10 THEN 'VIP'
    WHEN total_spent > 500 AND order_count > 5 THEN 'Premium'
    WHEN total_spent > 100 THEN 'Regular' ELSE'New'
  END as customer_segment,
  total_spent,
  order_count
FROM (
  SELECT 
    customer_id,
    SUM(total_amount) as total_spent,
    COUNT(*) as order_count
  FROM orders
  GROUP BY customer_id
) customer_stats
ORDER BY total_spent DESC;`,
        explanation: "This solution demonstrates advanced SQL techniques for comprehensive data analysis"
      }
    }
  ];

  // Mock datasets
  const datasets = [
    {
      id: 1,
      name: "Customer Demographics",
      description: "Customer information including age, location, and purchase history",
      type: "csv",
      size: 2048576,
      totalRows: 10000,
      columns: [
        { name: "customer_id", type: "int" },
        { name: "name", type: "string" },
        { name: "email", type: "string" },
        { name: "age", type: "int" },
        { name: "city", type: "string" },
        { name: "total_purchases", type: "float" }
      ],
      sampleData: [
        { customer_id: 1, name: "John Doe", email: "john@email.com", age: 32, city: "New York", total_purchases: 1250.50 },
        { customer_id: 2, name: "Jane Smith", email: "jane@email.com", age: 28, city: "Los Angeles", total_purchases: 890.25 },
        { customer_id: 3, name: "Bob Wilson", email: "bob@email.com", age: 45, city: "Chicago", total_purchases: 2100.75 }
      ]
    },
    {
      id: 2,
      name: "Sales Transactions",
      description: "Detailed transaction records with product and pricing information",
      type: "json",
      size: 5242880,
      totalRows: 25000,
      columns: [
        { name: "transaction_id", type: "string" },
        { name: "product_id", type: "int" },
        { name: "quantity", type: "int" },
        { name: "price", type: "float" },
        { name: "timestamp", type: "datetime" }
      ],
      sampleData: [
        { transaction_id: "TXN001", product_id: 101, quantity: 2, price: 25.99, timestamp: "2024-08-26T10:30:00Z" },
        { transaction_id: "TXN002", product_id: 102, quantity: 1, price: 89.99, timestamp: "2024-08-26T11:15:00Z" },
        { transaction_id: "TXN003", product_id: 103, quantity: 3, price: 15.50, timestamp: "2024-08-26T12:00:00Z" }
      ]
    }
  ];

  // Mock user progress
  const [userProgress, setUserProgress] = useState({
    1: { attempted: true, completed: false, hintsUsed: 1, attempts: 2 },
    2: { attempted: false, completed: false, hintsUsed: 0, attempts: 0 },
    3: { attempted: false, completed: false, hintsUsed: 0, attempts: 0 }
  });

  useEffect(() => {
    // Check for authenticated user
    const storedUser = localStorage.getItem('spark_user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }

    // Check screen size for responsive behavior
    const checkScreenSize = () => {
      setIsMobileView(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  useEffect(() => {
    // Load exercise code when switching exercises
    const currentExercise = exercises?.find(ex => ex?.id === currentExerciseId);
    if (currentExercise) {
      const savedCode = localStorage.getItem(`exercise_${currentExerciseId}_code`);
      if (savedCode) {
        setCode(savedCode);
      } else {
        // Set initial code template based on language
        const template = getInitialCodeTemplate(currentExercise?.language);
        setCode(template);
      }
    }
  }, [currentExerciseId]);

  const getInitialCodeTemplate = (language) => {
    switch (language) {
      case 'python':
        return `import pandas as pd
import numpy as np

# Your code here
`;
      case 'r':
        return `# Load required libraries
library(dplyr)

# Your code here
`;
      case 'sql':
        return `-- Write your SQL query here
SELECT 
  
FROM 
  
WHERE 
  ;`;
      default:
        return '# Start coding here...';
    }
  };

  const handleCodeChange = (newCode) => {
    setCode(newCode);
    // Auto-save code
    localStorage.setItem(`exercise_${currentExerciseId}_code`, newCode);
  };

  const handleRunCode = async (codeToRun) => {
    setIsRunning(true);
    setAttempts(prev => prev + 1);
    
    // Update user progress
    setUserProgress(prev => ({
      ...prev,
      [currentExerciseId]: {
        ...prev?.[currentExerciseId],
        attempted: true,
        attempts: (prev?.[currentExerciseId]?.attempts || 0) + 1
      }
    }));

    // Simulate code execution
    setTimeout(() => {
      const newOutput = [
        ...output,
        {
          type: 'info',
          content: `Executing ${exercises?.find(ex => ex?.id === currentExerciseId)?.language} code...`,
          timestamp: new Date()?.toISOString()
        }
      ];

      // Mock execution results
      const mockResults = generateMockResults(codeToRun);
      newOutput?.push(...mockResults);

      setOutput(newOutput);
      setIsRunning(false);

      // Mock test results
      const mockTestResults = generateMockTestResults();
      setTestResults(mockTestResults);

      // Check if exercise is completed
      if (mockTestResults?.passed) {
        setUserProgress(prev => ({
          ...prev,
          [currentExerciseId]: {
            ...prev?.[currentExerciseId],
            completed: true
          }
        }));
      }
    }, 2000);
  };

  const generateMockResults = (code) => {
    const results = [];
    const currentExercise = exercises?.find(ex => ex?.id === currentExerciseId);
    
    if (code?.trim()) {
      results?.push({
        type: 'output',
        content: `Code executed successfully!\n\nOutput for ${currentExercise?.title}:\n${currentExercise?.examples?.[0]?.output || 'Sample output here...'}`,
        timestamp: new Date()?.toISOString()
      });
    } else {
      results?.push({
        type: 'warning',
        content: 'No code to execute. Please write some code first.',
        timestamp: new Date()?.toISOString()
      });
    }

    return results;
  };

  const generateMockTestResults = () => {
    const passed = Math.random() > 0.3; // 70% chance of passing
    return {
      passed,
      passedCount: passed ? 5 : 3,
      totalCount: 5,
      tests: [
        { name: 'Data loading test', passed: true, message: 'Dataset loaded successfully' },
        { name: 'Missing value handling', passed: true, message: 'Missing values handled correctly' },
        { name: 'Data transformation', passed: passed, message: passed ? 'Transformations applied correctly' : 'Some transformations missing' },
        { name: 'Output format validation', passed: passed, message: passed ? 'Output format is correct' : 'Output format needs adjustment' },
        { name: 'Performance check', passed: true, message: 'Code executed within time limits' }
      ]
    };
  };

  const handleHintRequest = () => {
    setHintsUsed(prev => prev + 1);
    setUserProgress(prev => ({
      ...prev,
      [currentExerciseId]: {
        ...prev?.[currentExerciseId],
        hintsUsed: (prev?.[currentExerciseId]?.hintsUsed || 0) + 1
      }
    }));
  };

  const handleSolutionRequest = () => {
    setSolutionUnlocked(true);
  };

  const handleExerciseSelect = (exerciseId) => {
    setCurrentExerciseId(exerciseId);
    setHintsUsed(userProgress?.[exerciseId]?.hintsUsed || 0);
    setAttempts(userProgress?.[exerciseId]?.attempts || 0);
    setSolutionUnlocked(false);
    setOutput([]);
    setTestResults(null);
    if (isMobileView) {
      setActiveTab('instructions');
    }
  };

  const handleClearOutput = () => {
    setOutput([]);
    setTestResults(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('spark_user');
    localStorage.removeItem('spark_token');
    setCurrentUser(null);
    navigate('/user-login');
  };

  const currentExercise = exercises?.find(ex => ex?.id === currentExerciseId);

  const mobileTabContent = () => {
    switch (activeTab) {
      case 'instructions':
        return (
          <ExerciseInstructions
            exercise={currentExercise}
            onHintRequest={handleHintRequest}
            onSolutionRequest={handleSolutionRequest}
            hintsUsed={hintsUsed}
            solutionUnlocked={solutionUnlocked}
            attempts={attempts}
          />
        );
      case 'editor':
        return (
          <div className="h-full flex flex-col space-y-4">
            <CodeEditor
              language={currentExercise?.language}
              initialCode={code}
              onCodeChange={handleCodeChange}
              onRun={handleRunCode}
              isRunning={isRunning}
            />
            <DatasetBrowser
              datasets={datasets}
              onDatasetSelect={setSelectedDataset}
              selectedDataset={selectedDataset}
            />
          </div>
        );
      case 'output':
        return (
          <ConsoleOutput
            output={output}
            isRunning={isRunning}
            onClear={handleClearOutput}
            testResults={testResults}
          />
        );
      case 'progress':
        return (
          <ExerciseProgressSidebar
            exercises={exercises}
            currentExerciseId={currentExerciseId}
            onExerciseSelect={handleExerciseSelect}
            userProgress={userProgress}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header user={currentUser} onLogout={handleLogout} />
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Page Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-2">Interactive Coding Lab</h1>
              <p className="text-muted-foreground">
                Practice data science programming with real-time feedback and guided instruction
              </p>
            </div>
            <div className="hidden lg:flex items-center space-x-4">
              <div className="text-sm text-muted-foreground">
                Exercise {currentExerciseId} of {exercises?.length}
              </div>
              <Button variant="outline" size="sm" iconName="RotateCcw">
                Reset
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Tab Navigation */}
        {isMobileView && (
          <div className="mb-4 bg-card border border-border rounded-lg p-1">
            <nav className="flex space-x-1">
              {[
                { id: 'instructions', label: 'Instructions', icon: 'FileText' },
                { id: 'editor', label: 'Editor', icon: 'Code' },
                { id: 'output', label: 'Output', icon: 'Terminal' },
                { id: 'progress', label: 'Progress', icon: 'BarChart3' }
              ]?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    activeTab === tab?.id
                      ? 'bg-primary text-white' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span className="hidden sm:inline">{tab?.label}</span>
                </button>
              ))}
            </nav>
          </div>
        )}

        {/* Main Content */}
        {isMobileView ? (
          <div className="h-[calc(100vh-200px)]">
            {mobileTabContent()}
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-6 h-[calc(100vh-200px)]">
            {/* Left Panel - Instructions */}
            <div className="col-span-12 lg:col-span-5 xl:col-span-4">
              <ExerciseInstructions
                exercise={currentExercise}
                onHintRequest={handleHintRequest}
                onSolutionRequest={handleSolutionRequest}
                hintsUsed={hintsUsed}
                solutionUnlocked={solutionUnlocked}
                attempts={attempts}
              />
            </div>

            {/* Right Panel - Editor and Output */}
            <div className="col-span-12 lg:col-span-7 xl:col-span-6 flex flex-col space-y-4">
              {/* Code Editor */}
              <div className="flex-1">
                <CodeEditor
                  language={currentExercise?.language}
                  initialCode={code}
                  onCodeChange={handleCodeChange}
                  onRun={handleRunCode}
                  isRunning={isRunning}
                />
              </div>

              {/* Console Output */}
              <div className="h-64">
                <ConsoleOutput
                  output={output}
                  isRunning={isRunning}
                  onClear={handleClearOutput}
                  testResults={testResults}
                />
              </div>

              {/* Dataset Browser */}
              <DatasetBrowser
                datasets={datasets}
                onDatasetSelect={setSelectedDataset}
                selectedDataset={selectedDataset}
              />
            </div>

            {/* Far Right Panel - Progress Sidebar */}
            <div className="col-span-12 xl:col-span-2 hidden xl:block">
              <ExerciseProgressSidebar
                exercises={exercises}
                currentExerciseId={currentExerciseId}
                onExerciseSelect={handleExerciseSelect}
                userProgress={userProgress}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InteractiveCodingLab;