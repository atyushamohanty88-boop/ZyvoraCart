import axiosInstance from './axiosInstance';

export const productService = {
  /**
   * Fetch all products from the catalog.
   * @returns {Promise<Array>} List of product objects.
   */
  getAll: async () => {
    const response = await axiosInstance.get('/products');
    return response.data;
  },

  /**
   * Fetch a single product's details by ID.
   * @param {number|string} id - The product ID.
   * @returns {Promise<Object>} Product details object.
   */
  getById: async (id) => {
    const response = await axiosInstance.get(`/products/${id}`);
    return response.data;
  },

  /**
   * Create a new product. (Admin only)
   * @param {Object} productData - Product payload.
   * @returns {Promise<Object>} The created product details.
   */
  create: async (productData) => {
    const response = await axiosInstance.post('/products', productData);
    return response.data;
  },

  /**
   * Update an existing product's details. (Admin only)
   * @param {number|string} id - The product ID.
   * @param {Object} productData - Product payload.
   * @returns {Promise<Object>} The updated product details.
   */
  update: async (id, productData) => {
    const response = await axiosInstance.put(`/products/${id}`, productData);
    return response.data;
  },

  /**
   * Delete a product from inventory. (Admin only)
   * @param {number|string} id - The product ID.
   * @returns {Promise<Object>} The deleted product.
   */
  delete: async (id) => {
    const response = await axiosInstance.delete(`/products/${id}`);
    return response.data;
  }
};

export default productService;
