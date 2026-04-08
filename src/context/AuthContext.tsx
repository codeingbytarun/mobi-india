import { Shop, User, UserType } from '@/types';
import React, { createContext, useCallback, useContext, useState } from 'react';

interface AuthContextType {
  user: User | null;
  shop: Shop | null;
  isLoading: boolean;
  isSignedIn: boolean;
  
  // Auth methods
  login: (email: string, password: string, userType: UserType) => Promise<void>;
  register: (email: string, password: string, phone: string, userType: UserType) => Promise<void>;
  logout: () => Promise<void>;
  registerShop: (shopData: Omit<Shop, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [shop, setShop] = useState<Shop | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email: string, password: string, userType: UserType) => {
    setIsLoading(true);
    try {
      // TODO: Implement actual authentication with backend
      // This is a mock implementation
      const mockUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        phone: '',
        userType,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setUser(mockUser);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (email: string, password: string, phone: string, userType: UserType) => {
    setIsLoading(true);
    try {
      // TODO: Implement actual registration with backend
      const mockUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        phone,
        userType,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setUser(mockUser);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      // TODO: Implement actual logout with backend
      setUser(null);
      setShop(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const registerShop = useCallback(async (shopData: Omit<Shop, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    if (!user) throw new Error('User not authenticated');
    setIsLoading(true);
    try {
      // TODO: Implement actual shop registration with backend
      const mockShop: Shop = {
        ...shopData,
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id,
        rating: 0,
        reviewCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setShop(mockShop);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  const value: AuthContextType = {
    user,
    shop,
    isLoading,
    isSignedIn: !!user,
    login,
    register,
    logout,
    registerShop,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
