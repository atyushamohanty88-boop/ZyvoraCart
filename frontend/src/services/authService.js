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
};

export default authService;
