import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action?.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action?.payload };
    case 'SET_USER':
      return { 
        ...state, 
        user: action?.payload, 
        isAuthenticated: !!action?.payload,
        isLoading: false 
      };
    case 'SET_ERROR':
      return { ...state, error: action?.payload, isLoading: false };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    case 'LOGOUT':
      return { 
        user: null, 
        isAuthenticated: false, 
        isLoading: false, 
        error: null 
      };
    default:
      return state;
  }
};

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    // Check for existing session on app load
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // Check localStorage for user session
      const storedUser = localStorage.getItem('spark_user');
      const storedToken = localStorage.getItem('spark_token');
      
      if (storedUser && storedToken) {
        const user = JSON.parse(storedUser);
        // In a real app, you'd validate the token with your API
        dispatch({ type: 'SET_USER', payload: user });
      } else {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to check authentication status' });
    }
  };

  const login = async (credentials) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'CLEAR_ERROR' });

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock authentication logic
      if (credentials?.email && credentials?.password) {
        const mockUser = {
          id: 1,
          name: credentials?.email?.split('@')?.[0],
          email: credentials?.email,
          avatar: null,
          enrolledCourses: [1, 3, 5],
          completedLessons: 12,
          totalLessons: 45,
          skillLevel: 'Intermediate',
          joinDate: '2024-01-15',
          lastActive: new Date()?.toISOString()
        };

        // Store in localStorage
        localStorage.setItem('spark_user', JSON.stringify(mockUser));
        localStorage.setItem('spark_token', 'mock-jwt-token');

        dispatch({ type: 'SET_USER', payload: mockUser });
        return { success: true, user: mockUser };
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      const errorMessage = error?.message || 'Login failed';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const register = async (userData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'CLEAR_ERROR' });

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1200));

      // Mock registration logic
      if (userData?.email && userData?.password && userData?.name) {
        const newUser = {
          id: Date.now(),
          name: userData?.name,
          email: userData?.email,
          avatar: null,
          enrolledCourses: [],
          completedLessons: 0,
          totalLessons: 0,
          skillLevel: 'Beginner',
          joinDate: new Date()?.toISOString(),
          lastActive: new Date()?.toISOString()
        };

        // Store in localStorage
        localStorage.setItem('spark_user', JSON.stringify(newUser));
        localStorage.setItem('spark_token', 'mock-jwt-token');

        dispatch({ type: 'SET_USER', payload: newUser });
        return { success: true, user: newUser };
      } else {
        throw new Error('Please fill in all required fields');
      }
    } catch (error) {
      const errorMessage = error?.message || 'Registration failed';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const logout = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });

      // Clear localStorage
      localStorage.removeItem('spark_user');
      localStorage.removeItem('spark_token');

      // Simulate API call to invalidate token
      await new Promise(resolve => setTimeout(resolve, 500));

      dispatch({ type: 'LOGOUT' });
      return { success: true };
    } catch (error) {
      console.error('Logout failed:', error);
      // Even if logout fails, clear local state
      dispatch({ type: 'LOGOUT' });
      return { success: false, error: error?.message };
    }
  };

  const updateUser = async (updates) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));

      const updatedUser = { ...state?.user, ...updates };
      
      // Update localStorage
      localStorage.setItem('spark_user', JSON.stringify(updatedUser));

      dispatch({ type: 'SET_USER', payload: updatedUser });
      return { success: true, user: updatedUser };
    } catch (error) {
      const errorMessage = error?.message || 'Failed to update user';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = {
    ...state,
    login,
    register,
    logout,
    updateUser,
    clearError,
    checkAuthStatus
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Higher-order component for protected routes
export const withAuth = (Component) => {
  return function AuthenticatedComponent(props) {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </div>
      );
    }

    if (!isAuthenticated) {
      // In a real app, you'd redirect to login
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">Authentication Required</h2>
            <p className="text-muted-foreground">Please log in to access this page.</p>
          </div>
        </div>
      );
    }

    return <Component {...props} />;
  };
};

export { AuthContext };