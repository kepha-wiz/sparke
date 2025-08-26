import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const ProgressAnalytics = ({ analyticsData }) => {
  const weeklyData = [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 3.2 },
    { day: 'Wed', hours: 1.8 },
    { day: 'Thu', hours: 4.1 },
    { day: 'Fri', hours: 2.9 },
    { day: 'Sat', hours: 5.2 },
    { day: 'Sun', hours: 3.7 }
  ];

  const skillData = [
    { name: 'Python', value: 85, color: '#1e40af' },
    { name: 'Statistics', value: 72, color: '#0f766e' },
    { name: 'SQL', value: 68, color: '#ea580c' },
    { name: 'Machine Learning', value: 45, color: '#059669' }
  ];

  const COLORS = ['#1e40af', '#0f766e', '#ea580c', '#059669'];

  return (
    <div className="space-y-6">
      {/* Weekly Learning Time */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Weekly Learning Time</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="TrendingUp" size={16} />
            <span>+12% from last week</span>
          </div>
        </div>
        
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-card)', 
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="hours" fill="#1e40af" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skill Progress */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Skill Progress</h3>
          
          <div className="space-y-4">
            {skillData?.map((skill) => (
              <div key={skill?.name}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">{skill?.name}</span>
                  <span className="text-sm text-muted-foreground">{skill?.value}%</span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full transition-all duration-500 ease-out rounded-full"
                    style={{ 
                      width: `${skill?.value}%`,
                      backgroundColor: skill?.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Distribution */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Learning Distribution</h3>
          
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={skillData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {skillData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS?.[index % COLORS?.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-2 gap-2 mt-4">
            {skillData?.map((skill, index) => (
              <div key={skill?.name} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS?.[index % COLORS?.length] }}
                />
                <span className="text-xs text-muted-foreground">{skill?.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <Icon name="BookOpen" size={20} className="text-primary" />
          </div>
          <div className="text-2xl font-bold text-foreground mb-1">3</div>
          <div className="text-sm text-muted-foreground">Courses Completed This Month</div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <Icon name="Clock" size={20} className="text-warning" />
          </div>
          <div className="text-2xl font-bold text-foreground mb-1">23.5</div>
          <div className="text-sm text-muted-foreground">Hours This Week</div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="w-12 h-12 bg-error/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <Icon name="AlertCircle" size={20} className="text-error" />
          </div>
          <div className="text-2xl font-bold text-foreground mb-1">2</div>
          <div className="text-sm text-muted-foreground">Assignments Due Soon</div>
        </div>
      </div>
    </div>
  );
};

export default ProgressAnalytics;