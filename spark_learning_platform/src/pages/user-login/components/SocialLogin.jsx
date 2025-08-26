import React from 'react';
import Button from '../../../components/ui/Button';


const SocialLogin = ({ onSocialLogin, isLoading }) => {
  const socialProviders = [
    {
      name: 'Google',
      icon: 'Chrome',
      color: 'bg-white hover:bg-gray-50 text-gray-700 border border-border',
      provider: 'google'
    },
    {
      name: 'LinkedIn',
      icon: 'Linkedin',
      color: 'bg-[#0077B5] hover:bg-[#006399] text-white',
      provider: 'linkedin'
    }
  ];

  const handleSocialLogin = async (provider) => {
    if (isLoading) return;
    
    try {
      await onSocialLogin(provider);
    } catch (error) {
      console.error(`${provider} login failed:`, error);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mb-6">
      <div className="space-y-3">
        {socialProviders?.map((provider) => (
          <Button
            key={provider?.provider}
            variant="outline"
            size="lg"
            fullWidth
            onClick={() => handleSocialLogin(provider?.provider)}
            disabled={isLoading}
            className={`${provider?.color} transition-micro`}
            iconName={provider?.icon}
            iconPosition="left"
            iconSize={20}
          >
            Continue with {provider?.name}
          </Button>
        ))}
      </div>
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-background text-muted-foreground">
            Or sign in with email
          </span>
        </div>
      </div>
    </div>
  );
};

export default SocialLogin;