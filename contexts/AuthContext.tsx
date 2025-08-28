import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  username: string;
  phone: string;
  email: string;
  isAdmin: boolean;
  isVip: boolean;
  isSVip: boolean;
  vipEndDate?: string;
  svipEndDate?: string;
  balance: number;
  commissions: number;
  country: string;
  avatar: string;
  followers: number;
  following: number;
  likes: number;
  isBlocked: boolean;
  ghostMode?: boolean;
  supportLevel?: 1 | 2 | 3;
}

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  login: (credentials: LoginCredentials) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  transferCommissions: (toUserId: string, amount: number) => Promise<boolean>;
  blockUser: (userId: string, phoneId?: string) => Promise<boolean>;
  unblockUser: (userId: string) => Promise<boolean>;
  sendVIP: (userId: string, duration: string, type: 'vip' | 'svip') => Promise<boolean>;
  sendMessageToAll: (message: string) => Promise<boolean>;
}

interface LoginCredentials {
  username: string;
  password: string;
}

interface RegisterData {
  username: string;
  password: string;
  phone: string;
  email: string;
  country: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_CREDENTIALS = {
  username: 'مالك',
  password: 'مور',
  id: '1',
  phone: '00218915413143'
};

// قاعدة بيانات محلية للمستخدمين
const USERS_STORAGE_KEY = '@tiklib_users';
const BLOCKED_USERS_KEY = '@tiklib_blocked';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    loadStoredUser();
  }, []);

  const loadStoredUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('@tiklib_current_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Error loading user:', error);
    }
  };

  const saveUser = async (userData: User) => {
    try {
      await AsyncStorage.setItem('@tiklib_current_user', JSON.stringify(userData));
      setUser(userData);
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    try {
      // تحقق من بيانات المالك
      if (credentials.username === ADMIN_CREDENTIALS.username && 
          credentials.password === ADMIN_CREDENTIALS.password) {
        const adminUser: User = {
          id: '1',
          username: 'مالك',
          phone: '00218915413143',
          email: 'admin@tiklibia.com',
          isAdmin: true,
          isVip: true,
          isSVip: true,
          balance: 999999999,
          commissions: 999999999,
          country: 'ليبيا',
          avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg',
          followers: 999999,
          following: 999999,
          likes: 999999999,
          isBlocked: false,
          ghostMode: true,
          supportLevel: 3
        };
        await saveUser(adminUser);
        return true;
      }

      // تحقق من المستخدمين العاديين
      const usersData = await AsyncStorage.getItem(USERS_STORAGE_KEY);
      const users: User[] = usersData ? JSON.parse(usersData) : [];
      
      const foundUser = users.find(u => 
        u.username === credentials.username && 
        u.password === credentials.password
      );

      if (foundUser && !foundUser.isBlocked) {
        const { password, ...userWithoutPassword } = foundUser;
        await saveUser(userWithoutPassword as User);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    try {
      const usersData = await AsyncStorage.getItem(USERS_STORAGE_KEY);
      const users: any[] = usersData ? JSON.parse(usersData) : [];

      // تحقق من عدم وجود اسم المستخدم
      if (users.find(u => u.username === userData.username)) {
        return false;
      }

      const newUser = {
        ...userData,
        id: Date.now().toString(),
        isAdmin: false,
        isVip: false,
        isSVip: false,
        balance: 0,
        commissions: 0,
        avatar: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg',
        followers: 0,
        following: 0,
        likes: 0,
        isBlocked: false
      };

      users.push(newUser);
      await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

      const { password, ...userWithoutPassword } = newUser;
      await saveUser(userWithoutPassword as User);
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('@tiklib_current_user');
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      saveUser(updatedUser);
    }
  };

  const transferCommissions = async (toUserId: string, amount: number): Promise<boolean> => {
    if (!user || !user.isAdmin || amount <= 0) return false;

    try {
      const usersData = await AsyncStorage.getItem(USERS_STORAGE_KEY);
      const users: any[] = usersData ? JSON.parse(usersData) : [];
      
      const targetUserIndex = users.findIndex(u => u.id === toUserId);
      if (targetUserIndex === -1) return false;

      users[targetUserIndex].commissions += amount;
      await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
      return true;
    } catch (error) {
      console.error('Transfer error:', error);
      return false;
    }
  };

  const blockUser = async (userId: string, phoneId?: string): Promise<boolean> => {
    if (!user || !user.isAdmin) return false;

    try {
      const usersData = await AsyncStorage.getItem(USERS_STORAGE_KEY);
      const users: any[] = usersData ? JSON.parse(usersData) : [];
      
      const targetUserIndex = users.findIndex(u => 
        u.id === userId || (phoneId && u.phone === phoneId)
      );
      
      if (targetUserIndex === -1) return false;

      users[targetUserIndex].isBlocked = true;
      await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
      return true;
    } catch (error) {
      console.error('Block error:', error);
      return false;
    }
  };

  const unblockUser = async (userId: string): Promise<boolean> => {
    if (!user || !user.isAdmin) return false;

    try {
      const usersData = await AsyncStorage.getItem(USERS_STORAGE_KEY);
      const users: any[] = usersData ? JSON.parse(usersData) : [];
      
      const targetUserIndex = users.findIndex(u => u.id === userId);
      if (targetUserIndex === -1) return false;

      users[targetUserIndex].isBlocked = false;
      await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
      return true;
    } catch (error) {
      console.error('Unblock error:', error);
      return false;
    }
  };

  const sendVIP = async (userId: string, duration: string, type: 'vip' | 'svip'): Promise<boolean> => {
    if (!user || !user.isAdmin) return false;

    try {
      const usersData = await AsyncStorage.getItem(USERS_STORAGE_KEY);
      const users: any[] = usersData ? JSON.parse(usersData) : [];
      
      const targetUserIndex = users.findIndex(u => u.id === userId);
      if (targetUserIndex === -1) return false;

      const now = new Date();
      const endDate = new Date(now);

      // حساب تاريخ الانتهاء
      switch (duration) {
        case '1day': endDate.setDate(now.getDate() + 1); break;
        case '2days': endDate.setDate(now.getDate() + 2); break;
        case '3days': endDate.setDate(now.getDate() + 3); break;
        case '1week': endDate.setDate(now.getDate() + 7); break;
        case '2weeks': endDate.setDate(now.getDate() + 14); break;
        case '3weeks': endDate.setDate(now.getDate() + 21); break;
        case '1month': endDate.setMonth(now.getMonth() + 1); break;
        case '2months': endDate.setMonth(now.getMonth() + 2); break;
        case '3months': endDate.setMonth(now.getMonth() + 3); break;
        case '1year': endDate.setFullYear(now.getFullYear() + 1); break;
        case '2years': endDate.setFullYear(now.getFullYear() + 2); break;
        case '3years': endDate.setFullYear(now.getFullYear() + 3); break;
      }

      if (type === 'vip') {
        users[targetUserIndex].isVip = true;
        users[targetUserIndex].vipEndDate = endDate.toISOString();
      } else {
        users[targetUserIndex].isSVip = true;
        users[targetUserIndex].svipEndDate = endDate.toISOString();
      }

      await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
      return true;
    } catch (error) {
      console.error('Send VIP error:', error);
      return false;
    }
  };

  const sendMessageToAll = async (message: string): Promise<boolean> => {
    if (!user || !user.isAdmin) return false;
    
    try {
      const messagesData = await AsyncStorage.getItem('@tiklib_global_messages');
      const messages = messagesData ? JSON.parse(messagesData) : [];
      
      messages.push({
        id: Date.now().toString(),
        message,
        timestamp: new Date().toISOString(),
        from: 'الإدارة'
      });

      await AsyncStorage.setItem('@tiklib_global_messages', JSON.stringify(messages));
      return true;
    } catch (error) {
      console.error('Send message error:', error);
      return false;
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAdmin: user?.isAdmin || false,
      login,
      register,
      logout,
      updateUser,
      transferCommissions,
      blockUser,
      unblockUser,
      sendVIP,
      sendMessageToAll
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};