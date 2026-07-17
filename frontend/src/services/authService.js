import axiosInstance from './axiosInstance';

export const authService = {
  /**
   * Register a new user account.
   * @param {Object} userData - Registration payload containing email, password, and full_name.
   * @returns {Promise<Object>} The registered user profile returned from the backend.
   */
  register: async (userData) => {
    const response = await axiosInstance.post('/auth/register', userData);
    return response.data;
  },

  /**
   * Authenticate user credentials and store JWT tokens.
   * @param {Object} credentials - Object containing email and password.
   * @returns {Promise<Object>} Object containing user details and the access token.
   */
  login: async (credentials) => {
    const response = await axiosInstance.post('/auth/login', credentials);
    const { access_token, refresh_token, user } = response.data;

    // Save items to localStorage
    localStorage.setItem('accessToken', access_token);
    localStorage.setItem('refreshToken', refresh_token);
    localStorage.setItem('user', JSON.stringify(user));

    return { user, accessToken: access_token };
  },

  /**
   * Log out the current user, clearing local storage and emitting logout events.
   */
  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    // Dispatch local event for AuthContext synchronization
    window.dispatchEvent(new Event('auth-logout'));
  },

  /**
   * Get the current user profile from local storage.
   * @returns {Object|null} The user object or null if unauthenticated.
   */
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }
};

export default authService;
