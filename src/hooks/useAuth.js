import { useState, useEffect, createContext, useContext } from 'react';
import { useRouter } from 'next/router';
import * as authService from '../services/auth/authService';

// Tạo Auth Context
const AuthContext = createContext(null);

/**
 * Auth Provider Component
 * Wrap app với provider này để sử dụng auth context
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Kiểm tra authentication khi component mount (chỉ chạy ở client)
  useEffect(() => {
    // Chỉ check auth khi đã ở client side
    if (typeof window !== 'undefined') {
      checkAuth();
    } else {
      setLoading(false);
    }
  }, []);

  const checkAuth = async () => {
    // Chỉ chạy ở client side
    if (typeof window === 'undefined') {
      setLoading(false);
      return;
    }

    try {
      const token = authService.getToken();
      const userData = authService.getCurrentUser();

      if (token && userData) {
        // Set user ngay lập tức từ localStorage để không bị mất khi reload
        setUser(userData);
        setLoading(false); // Set loading false ngay để UI không bị delay
        
        // Verify token bằng cách gọi getProfile ở background (không block UI)
        // Nếu token không hợp lệ, sẽ được xử lý bởi interceptor
        authService.getProfile()
          .then((profileResult) => {
            if (profileResult.success && profileResult.data?.user) {
              // Cập nhật user data từ server nếu có
              const updatedUser = profileResult.data.user;
              localStorage.setItem('user', JSON.stringify(updatedUser));
              setUser(updatedUser);
            }
          })
          .catch((error) => {
            // Nếu getProfile fail, giữ nguyên user từ localStorage
            // Interceptor sẽ xử lý nếu token thực sự không hợp lệ (401)
            console.log('Profile check failed, keeping cached user');
          });
      } else {
        setUser(null);
        setLoading(false);
      }
    } catch (error) {
      console.error('Auth check error:', error);
      // Không clear user nếu chỉ là lỗi network
      const userData = authService.getCurrentUser();
      if (userData) {
        setUser(userData);
      } else {
        setUser(null);
      }
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    try {
      const result = await authService.login({ email, password });
      if (result.success) {
        setUser(result.data.user);
        return { success: true, data: result.data };
      } else {
        return { success: false, error: result.error };
      }
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (email, password, name) => {
    setLoading(true);
    try {
      const result = await authService.register({ email, password, name });
      if (result.success) {
        setUser(result.data.user);
        return { success: true, data: result.data };
      } else {
        return { success: false, error: result.error };
      }
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    router.push('/login');
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    checkAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Hook để sử dụng auth context
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export default useAuth;

