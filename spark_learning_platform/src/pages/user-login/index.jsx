import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import LoginHeader from './components/LoginHeader';
import SocialLogin from './components/SocialLogin';
import LoginForm from './components/LoginForm';
import SecurityBadges from './components/SecurityBadges';
import Icon from '../../components/AppIcon';


const UserLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [rateLimitMessage, setRateLimitMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  // Mock credentials for testing
  const mockCredentials = {
    email: 'student@sparklearning.com',
    password: 'password123'
  };

  useEffect(() => {
    // Clear any existing errors when component mounts
    setError('');
    setRateLimitMessage('');

    // Check if user is already logged in
    const existingUser = localStorage.getItem('spark_user');
    if (existingUser) {
      const redirectTo = location?.state?.from || '/student-dashboard';
      navigate(redirectTo, { replace: true });
    }
  }, [navigate, location]);

  const handleLogin = async (formData) => {
    setIsLoading(true);
    setError('');
    setRateLimitMessage('');

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock authentication logic
      if (formData?.email === mockCredentials?.email && formData?.password === mockCredentials?.password) {
        const mockUser = {
          id: 1,
          name: 'Alex Johnson',
          email: formData?.email,
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
          enrolledCourses: [1, 3, 5],
          completedLessons: 24,
          totalLessons: 67,
          skillLevel: 'Intermediate',
          joinDate: '2024-01-15',
          lastActive: new Date()?.toISOString(),
          streak: 12,
          certificates: 2,
          studyHours: 156
        };

        // Store user data
        localStorage.setItem('spark_user', JSON.stringify(mockUser));
        localStorage.setItem('spark_token', 'mock-jwt-token-' + Date.now());
        
        if (formData?.rememberMe) {
          localStorage.setItem('spark_remember', 'true');
        }

        setIsLoading(false);
        return { success: true, user: mockUser };
      } else {
        // Mock rate limiting after 3 failed attempts
        const attempts = parseInt(localStorage.getItem('login_attempts') || '0') + 1;
        localStorage.setItem('login_attempts', attempts?.toString());

        if (attempts >= 3) {
          setRateLimitMessage('Too many failed attempts. Please try again in 15 minutes.');
          setTimeout(() => {
            localStorage.removeItem('login_attempts');
            setRateLimitMessage('');
          }, 900000); // 15 minutes
        }

        throw new Error('Invalid email or password. Please check your credentials and try again.');
      }
    } catch (err) {
      setError(err?.message);
      setIsLoading(false);
      return { success: false, error: err?.message };
    }
  };

  const handleSocialLogin = async (provider) => {
    setIsLoading(true);
    setError('');

    try {
      // Simulate social login delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      const mockSocialUser = {
        id: 2,
        name: provider === 'google' ? 'Sarah Chen' : 'Michael Rodriguez',
        email: provider === 'google' ? 'sarah.chen@gmail.com' : 'michael.r@linkedin.com',
        avatar: provider === 'google' ?'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face' :'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        enrolledCourses: [2, 4],
        completedLessons: 8,
        totalLessons: 32,
        skillLevel: 'Beginner',
        joinDate: new Date()?.toISOString(),
        lastActive: new Date()?.toISOString(),
        streak: 3,
        certificates: 0,
        studyHours: 24,
        provider: provider
      };

      localStorage.setItem('spark_user', JSON.stringify(mockSocialUser));
      localStorage.setItem('spark_token', `mock-${provider}-token-` + Date.now());

      setIsLoading(false);
      navigate('/student-dashboard');
    } catch (err) {
      setError(`${provider} login failed. Please try again.`);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <LoginHeader />
      <main className="flex-1 py-12 px-6">
        <div className="max-w-md mx-auto">
          {rateLimitMessage && (
            <div className="mb-6 p-4 bg-warning/10 border border-warning/20 rounded-md">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-warning flex-shrink-0" />
                <p className="text-sm text-warning">{rateLimitMessage}</p>
              </div>
            </div>
          )}

          <SocialLogin 
            onSocialLogin={handleSocialLogin}
            isLoading={isLoading}
          />

          <LoginForm
            onLogin={handleLogin}
            isLoading={isLoading}
            error={error}
          />

          <SecurityBadges />
        </div>
      </main>
      <footer className="bg-muted/30 border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-4">
              Join thousands of learners advancing their data science careers
            </p>
            <div className="flex items-center justify-center space-x-6 text-xs text-muted-foreground">
              <span>© {new Date()?.getFullYear()} Spark Learning</span>
              <a href="#" className="hover:text-foreground transition-micro">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-micro">Terms of Service</a>
              <a href="#" className="hover:text-foreground transition-micro">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UserLogin;