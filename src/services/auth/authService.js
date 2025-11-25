import apiClient from '../api/client';

/**
 * Auth Service - Xử lý tất cả các API liên quan đến authentication
 */

/**
 * Đăng ký tài khoản mới
 * @param {Object} data - { email, password, name? }
 * @returns {Promise} Response với access_token và user info
 */
export const register = async (data) => {
  try {
    const response = await apiClient.post('/auth/register', {
      email: data.email,
      password: data.password,
      name: data.name || '',
    });

    // Lưu token và user info vào localStorage
    if (response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message || 'Đăng ký thất bại',
      status: error.response?.status,
    };
  }
};

/**
 * Đăng nhập
 * @param {Object} data - { email, password }
 * @returns {Promise} Response với access_token và user info
 */
export const login = async (data) => {
  try {
    const response = await apiClient.post('/auth/login', {
      email: data.email,
      password: data.password,
    });

    // Lưu token và user info vào localStorage
    if (response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message || 'Đăng nhập thất bại',
      status: error.response?.status,
    };
  }
};

/**
 * Lấy thông tin profile của user hiện tại
 * @returns {Promise} User profile
 */
export const getProfile = async () => {
  try {
    const response = await apiClient.get('/auth/profile');
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message || 'Lấy thông tin thất bại',
      status: error.response?.status,
    };
  }
};

/**
 * Đăng xuất
 */
export const logout = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('user');
  if (typeof window !== 'undefined') {
    window.location.href = '/login';
  }
};

/**
 * Kiểm tra xem user đã đăng nhập chưa
 * @returns {boolean}
 */
export const isAuthenticated = () => {
  if (typeof window === 'undefined') return false;
  const token = localStorage.getItem('access_token');
  return !!token;
};

/**
 * Lấy thông tin user từ localStorage
 * @returns {Object|null}
 */
export const getCurrentUser = () => {
  if (typeof window === 'undefined') return null;
  const userStr = localStorage.getItem('user');
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
};

/**
 * Lấy token từ localStorage
 * @returns {string|null}
 */
export const getToken = () => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('access_token');
};

