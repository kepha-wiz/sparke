import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import SocialRegistration from './components/SocialRegistration';
import RegistrationForm from './components/RegistrationForm';
import TrustSignals from './components/TrustSignals';

const UserRegistration = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [registrationStep, setRegistrationStep] = useState('form'); // 'form' | 'verification'
  const [userEmail, setUserEmail] = useState('');
  const navigate = useNavigate();

  const handleSocialRegister = async (provider) => {
    setIsLoading(true);
    try {
      // Simulate social registration API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock successful social registration
      console.log(`Registering with ${provider}`);
      
      // In a real app, this would handle OAuth flow
      // For now, redirect to dashboard
      navigate('/student-dashboard');
    } catch (error) {
      console.error('Social registration failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = async (formData) => {
    setIsLoading(true);
    try {
      // Simulate registration API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock successful registration
      console.log('Registration data:', formData);
      setUserEmail(formData?.email);
      setRegistrationStep('verification');
    } catch (error) {
      console.error('Registration failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendVerification = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Verification email resent');
    } catch (error) {
      console.error('Failed to resend verification:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (registrationStep === 'verification') {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        
        <div className="max-w-md mx-auto px-6 py-12">
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
              <Icon name="Mail" size={32} className="text-success" />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-foreground">Check Your Email</h1>
              <p className="text-muted-foreground">
                We've sent a verification link to
              </p>
              <p className="font-medium text-foreground">{userEmail}</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div className="flex items-start space-x-3">
                <Icon name="Info" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                <div className="text-sm text-muted-foreground space-y-2">
                  <p>Click the verification link in your email to activate your account.</p>
                  <p>Don't see the email? Check your spam folder or request a new one.</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleResendVerification}
                disabled={isLoading}
                className="text-primary hover:text-primary/80 text-sm font-medium transition-colors disabled:opacity-50"
              >
                {isLoading ? 'Sending...' : 'Resend verification email'}
              </button>
              
              <div className="text-sm text-muted-foreground">
                Already verified?{' '}
                <Link to="/user-login" className="text-primary hover:underline font-medium">
                  Sign in to your account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Registration Form */}
          <div className="lg:col-span-2">
            <div className="max-w-md mx-auto lg:mx-0">
              {/* Header */}
              <div className="text-center lg:text-left mb-8">
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Start Your Data Science Journey
                </h1>
                <p className="text-muted-foreground">
                  Join thousands of students and professionals mastering data science and statistics
                </p>
              </div>

              {/* Social Registration */}
              <SocialRegistration 
                onSocialRegister={handleSocialRegister}
                isLoading={isLoading}
              />

              {/* Registration Form */}
              <RegistrationForm 
                onSubmit={handleFormSubmit}
                isLoading={isLoading}
              />

              {/* Login Link */}
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Already have an account?{' '}
                  <Link 
                    to="/user-login" 
                    className="text-primary hover:underline font-medium"
                  >
                    Sign in here
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Trust Signals Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-card border border-border rounded-lg p-6">
                <TrustSignals />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA Section */}
      <div className="bg-muted/30 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center space-y-6">
            <h2 className="text-2xl font-bold text-foreground">
              Why Choose Spark Learning?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <Icon name="Code" size={24} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Interactive Learning</h3>
                <p className="text-sm text-muted-foreground">
                  Hands-on coding exercises and real-world projects
                </p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto">
                  <Icon name="Users" size={24} className="text-secondary" />
                </div>
                <h3 className="font-semibold text-foreground">Expert Instructors</h3>
                <p className="text-sm text-muted-foreground">
                  Learn from industry professionals and academics
                </p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
                  <Icon name="Award" size={24} className="text-accent" />
                </div>
                <h3 className="font-semibold text-foreground">Career Support</h3>
                <p className="text-sm text-muted-foreground">
                  Job placement assistance and industry connections
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserRegistration;