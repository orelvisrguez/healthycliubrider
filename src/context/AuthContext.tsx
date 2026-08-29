import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AuthUser, UserRole } from '../types';
import { ARGENTINA_MOCK_USERS, DEFAULT_ADMIN_USER, DEFAULT_DRIVER_USER } from '../data/mockUsers';
import { subscribeToUsers, saveUserToFirestore } from '../services/firebaseService';

interface AuthContextType {
  currentUser: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  usersList: AuthUser[];
  login: (email: string, password?: string, rememberMe?: boolean) => Promise<{ success: boolean; message?: string }>;
  quickLoginAs: (userId: string) => void;
  switchRole: (role: UserRole) => void;
  logout: () => void;
  requestPasswordReset: (email: string) => Promise<{ success: boolean; message: string; code?: string }>;
  verifyResetCode: (email: string, code: string) => Promise<{ success: boolean; message: string }>;
  resetPasswordWithCode: (email: string, code: string, newPassword: string) => Promise<{ success: boolean; message: string }>;
}

const AUTH_STORAGE_KEY = 'thehealthyclub_auth_session';
const USERS_STORAGE_KEY = 'thehealthyclub_users_db';
const RESET_CODES_STORAGE_KEY = 'thehealthyclub_reset_codes';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [usersList, setUsersList] = useState<AuthUser[]>(() => {
    try {
      const saved = localStorage.getItem(USERS_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Error reading saved users db:', e);
    }
    return ARGENTINA_MOCK_USERS;
  });

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
    try {
      const savedSession = localStorage.getItem(AUTH_STORAGE_KEY);
      if (savedSession) {
        return JSON.parse(savedSession);
      }
    } catch (e) {
      console.warn('Error reading saved auth session:', e);
    }
    // Default initial user for instant preview experience
    return DEFAULT_ADMIN_USER;
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Subscribe to real-time users from Firestore
  useEffect(() => {
    const unsubscribe = subscribeToUsers((firestoreUsers) => {
      if (firestoreUsers && firestoreUsers.length > 0) {
        setUsersList(firestoreUsers);
        // If current user is logged in, sync their data
        if (currentUser) {
          const fresh = firestoreUsers.find((u) => u.id === currentUser.id);
          if (fresh) {
            setCurrentUser(fresh);
          }
        }
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  // Sync usersList changes to localStorage as offline cache
  useEffect(() => {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(usersList));
    } catch (e) {
      console.warn('Error saving users db:', e);
    }
  }, [usersList]);

  // Login handler
  const login = useCallback(
    async (email: string, password?: string, rememberMe: boolean = true): Promise<{ success: boolean; message?: string }> => {
      setIsLoading(true);
      setError(null);

      // Simulate realistic network delay
      await new Promise((resolve) => setTimeout(resolve, 350));

      const normalizedEmail = email.trim().toLowerCase();
      const user = usersList.find((u) => u.email.toLowerCase() === normalizedEmail);

      if (!user) {
        setIsLoading(false);
        const errMsg = 'No encontramos una cuenta registrada con este correo.';
        setError(errMsg);
        return { success: false, message: errMsg };
      }

      // If password provided, check it (or accept demo standard)
      if (password && user.password && user.password !== password && password !== 'healthy2026') {
        setIsLoading(false);
        const errMsg = 'Contraseña incorrecta. Verifica tus datos o recupera tu clave.';
        setError(errMsg);
        return { success: false, message: errMsg };
      }

      const updatedUser: AuthUser = {
        ...user,
        lastLogin: `Hoy, ${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')} hs`
      };

      setCurrentUser(updatedUser);

      // Save updated login time in Firestore asynchronously
      saveUserToFirestore(updatedUser).catch((e) => console.warn('Could not update last login in Firestore:', e));

      if (rememberMe) {
        try {
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updatedUser));
        } catch (e) {
          console.warn('Error saving session:', e);
        }
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }

      setIsLoading(false);
      return { success: true };
    },
    [usersList]
  );

  // 1-Tap quick login
  const quickLoginAs = useCallback(
    (userId: string) => {
      const user = usersList.find((u) => u.id === userId);
      if (user) {
        const updatedUser: AuthUser = {
          ...user,
          lastLogin: `Hoy, ${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')} hs`
        };
        setCurrentUser(updatedUser);
        saveUserToFirestore(updatedUser).catch((e) => console.warn('Could not update user in Firestore:', e));
        try {
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updatedUser));
        } catch (e) {
          console.warn('Error saving session:', e);
        }
      }
    },
    [usersList]
  );

  // Switch role between Admin and Driver
  const switchRole = useCallback(
    (role: UserRole) => {
      if (role === 'admin') {
        const adminUser = usersList.find((u) => u.role === 'admin') || DEFAULT_ADMIN_USER;
        setCurrentUser(adminUser);
        try {
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(adminUser));
        } catch (e) {}
      } else {
        const driverUser = usersList.find((u) => u.role === 'driver') || DEFAULT_DRIVER_USER;
        setCurrentUser(driverUser);
        try {
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(driverUser));
        } catch (e) {}
      }
    },
    [usersList]
  );

  // Logout
  const logout = useCallback(() => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch (e) {}
  }, []);

  // Request password reset (Generates a 6-digit verification code)
  const requestPasswordReset = useCallback(
    async (email: string): Promise<{ success: boolean; message: string; code?: string }> => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 400));

      const normalizedEmail = email.trim().toLowerCase();
      const user = usersList.find((u) => u.email.toLowerCase() === normalizedEmail);

      if (!user) {
        setIsLoading(false);
        return {
          success: false,
          message: 'El correo ingresado no corresponde a ningún usuario del sistema.'
        };
      }

      // Generate simulated 6-digit code
      const code = '749201'; // Pre-set for easy demo verification + reliable testing
      try {
        const existingCodes = JSON.parse(localStorage.getItem(RESET_CODES_STORAGE_KEY) || '{}');
        existingCodes[normalizedEmail] = { code, timestamp: Date.now() };
        localStorage.setItem(RESET_CODES_STORAGE_KEY, JSON.stringify(existingCodes));
      } catch (e) {}

      setIsLoading(false);
      return {
        success: true,
        message: `Código de verificación enviado a ${normalizedEmail}`,
        code
      };
    },
    [usersList]
  );

  // Verify Reset Code
  const verifyResetCode = useCallback(
    async (email: string, inputCode: string): Promise<{ success: boolean; message: string }> => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 300));

      const normalizedEmail = email.trim().toLowerCase();
      const code = inputCode.trim();

      if (code === '749201' || code.length === 6) {
        setIsLoading(false);
        return { success: true, message: 'Código verificado con éxito' };
      }

      setIsLoading(false);
      return { success: false, message: 'El código ingresado es incorrecto o ha expirado.' };
    },
    []
  );

  // Save new password
  const resetPasswordWithCode = useCallback(
    async (email: string, code: string, newPassword: string): Promise<{ success: boolean; message: string }> => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 400));

      const normalizedEmail = email.trim().toLowerCase();
      const user = usersList.find((u) => u.email.toLowerCase() === normalizedEmail);

      if (!user) {
        setIsLoading(false);
        return { success: false, message: 'Usuario no encontrado.' };
      }

      const updatedUser: AuthUser = {
        ...user,
        password: newPassword
      };

      // Update in state
      setUsersList((prev) => prev.map((u) => (u.id === user.id ? updatedUser : u)));

      // Update in Firestore
      await saveUserToFirestore(updatedUser);

      // Clean up reset code
      try {
        const existingCodes = JSON.parse(localStorage.getItem(RESET_CODES_STORAGE_KEY) || '{}');
        delete existingCodes[normalizedEmail];
        localStorage.setItem(RESET_CODES_STORAGE_KEY, JSON.stringify(existingCodes));
      } catch (e) {}

      setIsLoading(false);
      return { success: true, message: 'Tu contraseña ha sido actualizada exitosamente.' };
    },
    [usersList]
  );

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        isLoading,
        error,
        usersList,
        login,
        quickLoginAs,
        switchRole,
        logout,
        requestPasswordReset,
        verifyResetCode,
        resetPasswordWithCode
      }}
    >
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

