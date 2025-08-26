import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const Header = ({ user = null, onLogout = () => {} }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    { label: 'Courses', path: '/course-catalog', icon: 'BookOpen' },
    { label: 'Dashboard', path: '/student-dashboard', icon: 'LayoutDashboard', authRequired: true },
    { label: 'Lab', path: '/interactive-coding-lab', icon: 'Code', authRequired: true },
  ];

  const handleSearch = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      navigate(`/course-catalog?search=${encodeURIComponent(searchQuery?.trim())}`);
      setSearchQuery('');
      setIsSearchExpanded(false);
    }
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
        setIsSearchExpanded(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const Logo = () => (
    <Link to="/" className="flex items-center space-x-2 text-primary hover:opacity-80 transition-micro">
      <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
        <Icon name="Zap" size={20} color="white" />
      </div>
      <span className="font-heading font-semibold text-xl text-foreground">
        Spark Learning
      </span>
    </Link>
  );

  const SearchBar = ({ mobile = false }) => (
    <form onSubmit={handleSearch} className={mobile ? "w-full" : "hidden md:flex"}>
      <div className={`relative ${mobile ? 'w-full' : 'w-80'}`}>
        <Input
          type="search"
          placeholder="Search courses..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e?.target?.value)}
          className={`${mobile ? 'w-full' : ''} pl-10`}
        />
        <Icon 
          name="Search" 
          size={18} 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none" 
        />
      </div>
    </form>
  );

  const MobileSearchToggle = () => (
    <button
      onClick={() => setIsSearchExpanded(!isSearchExpanded)}
      className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-micro"
      aria-label="Toggle search"
    >
      <Icon name="Search" size={20} />
    </button>
  );

  const AuthSection = () => {
    if (user) {
      return (
        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-muted-foreground hover:text-foreground transition-micro">
            <Icon name="Bell" size={20} />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full"></span>
          </button>
          <div className="relative group">
            <button className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted transition-micro">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Icon name="User" size={16} color="white" />
              </div>
              <span className="hidden md:block font-medium text-sm">{user?.name || 'User'}</span>
              <Icon name="ChevronDown" size={16} className="hidden md:block" />
            </button>
            <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-md shadow-elevation-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-micro z-50">
              <div className="py-2">
                <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-muted transition-micro">
                  Profile
                </Link>
                <Link to="/settings" className="block px-4 py-2 text-sm hover:bg-muted transition-micro">
                  Settings
                </Link>
                <hr className="my-2 border-border" />
                <button 
                  onClick={onLogout}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-muted transition-micro"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="flex items-center space-x-3">
        <Link to="/user-login">
          <Button variant="ghost" size="sm">
            Sign In
          </Button>
        </Link>
        <Link to="/user-registration">
          <Button variant="default" size="sm">
            Get Started
          </Button>
        </Link>
      </div>
    );
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <Logo />

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigationItems?.map((item) => {
                if (item?.authRequired && !user) return null;
                
                return (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-micro ${
                      isActivePath(item?.path)
                        ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon name={item?.icon} size={16} />
                    <span>{item?.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Search & Auth */}
            <div className="hidden md:flex items-center space-x-4">
              <SearchBar />
              <AuthSection />
            </div>

            {/* Mobile Controls */}
            <div className="flex md:hidden items-center space-x-2">
              <MobileSearchToggle />
              {user && (
                <button className="relative p-2 text-muted-foreground hover:text-foreground transition-micro">
                  <Icon name="Bell" size={20} />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full"></span>
                </button>
              )}
              <button
                onClick={handleMobileMenuToggle}
                className="p-2 text-muted-foreground hover:text-foreground transition-micro"
                aria-label="Toggle menu"
              >
                <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          {isSearchExpanded && (
            <div className="md:hidden py-4 border-t border-border">
              <SearchBar mobile />
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-card border-t border-border shadow-elevation-2">
            <div className="px-6 py-4 space-y-4">
              {/* Navigation Items */}
              <nav className="space-y-2">
                {navigationItems?.map((item) => {
                  if (item?.authRequired && !user) return null;
                  
                  return (
                    <Link
                      key={item?.path}
                      to={item?.path}
                      onClick={closeMobileMenu}
                      className={`flex items-center space-x-3 px-3 py-3 rounded-md text-base font-medium transition-micro ${
                        isActivePath(item?.path)
                          ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                    >
                      <Icon name={item?.icon} size={20} />
                      <span>{item?.label}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Mobile Auth Section */}
              <div className="pt-4 border-t border-border">
                {user ? (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 px-3 py-2">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <Icon name="User" size={20} color="white" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{user?.name || 'User'}</p>
                        <p className="text-xs text-muted-foreground">{user?.email}</p>
                      </div>
                    </div>
                    <Link
                      to="/profile"
                      onClick={closeMobileMenu}
                      className="flex items-center space-x-3 px-3 py-3 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-micro"
                    >
                      <Icon name="User" size={20} />
                      <span>Profile</span>
                    </Link>
                    <Link
                      to="/settings"
                      onClick={closeMobileMenu}
                      className="flex items-center space-x-3 px-3 py-3 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-micro"
                    >
                      <Icon name="Settings" size={20} />
                      <span>Settings</span>
                    </Link>
                    <button
                      onClick={() => {
                        onLogout();
                        closeMobileMenu();
                      }}
                      className="flex items-center space-x-3 px-3 py-3 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-micro w-full text-left"
                    >
                      <Icon name="LogOut" size={20} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Link to="/user-login" onClick={closeMobileMenu}>
                      <Button variant="ghost" fullWidth>
                        Sign In
                      </Button>
                    </Link>
                    <Link to="/user-registration" onClick={closeMobileMenu}>
                      <Button variant="default" fullWidth>
                        Get Started
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
      {/* Header Spacer */}
      <div className="h-16"></div>
    </>
  );
};

export default Header;