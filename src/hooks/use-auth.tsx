'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import { API_ENDPOINTS } from '@/config/api';
import { AuthUser, AuthContextType, User, UserCreate, Token, APIError } from '@/types/api';
import { toast } from 'sonner';

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Initialize auth state on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = apiClient.getToken();
        if (token) {
          // TODO: Implement token validation and user info fetching
          // For now, we'll set the user as authenticated with token
          setUser({ user: {} as User, token }); // Temporary until we implement user fetching
        }
      } catch (error) {
        console.error('Auth initialization failed:', error);
        apiClient.clearToken();
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    try {
      setIsLoading(true);
      const tokenData: Token = await apiClient.post(API_ENDPOINTS.LOGIN, {
        username: email, // API expects username field
        password,
      });

      apiClient.setToken(tokenData.access_token);

      // TODO: Fetch user details after login
      // For now, create a temporary user object
      const tempUser: User = {
        id: 0, // Will be replaced when we fetch user data
        email,
        role: 'member', // Will be replaced when we fetch user data
        created_at: new Date().toISOString(),
        is_active: true,
      };

      setUser({ user: tempUser, token: tokenData.access_token });
      toast.success('Login successful!');
      router.push('/dashboard');
    } catch (error: unknown) {
      const apiError = error as APIError;
      const message = apiError.detail || 'Login failed. Please check your credentials.';
      toast.error(message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: UserCreate): Promise<void> => {
    try {
      setIsLoading(true);
      const newUser: User = await apiClient.post(API_ENDPOINTS.REGISTER, userData);

      // After registration, auto login
      await login(userData.email, userData.password);

      toast.success('Account created successfully!');
    } catch (error: unknown) {
      const apiError = error as APIError;
      const message = apiError.detail || 'Registration failed. Please try again.';
      toast.error(message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = (): void => {
    apiClient.clearToken();
    setUser(null);
    toast.success('Logged out successfully');
    router.push('/auth/login');
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
