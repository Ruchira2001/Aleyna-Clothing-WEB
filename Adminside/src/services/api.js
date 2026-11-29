const API_BASE = import.meta.env.VITE_API_URL || (typeof window !== 'undefined' && (window.location.port === '5173' || window.location.port === '5174') ? 'http://localhost:5000/api' : '/api');

const getAuthHeaders = () => {
  const token = localStorage.getItem('aleyna_admin_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

export const adminApi = {
  // Auth
  login: async (email, password) => {
    const res = await fetch(`${API_BASE}/auth/admin-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return res.json();
  },

  getMe: async () => {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  updateAdminProfile: async (profileData) => {
    const res = await fetch(`${API_BASE}/auth/admin-profile`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(profileData)
    });
    return res.json();
  },

  // Customers
  getCustomers: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/customers${query ? `?${query}` : ''}`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  getCustomerById: async (id) => {
    const res = await fetch(`${API_BASE}/customers/${id}`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  createCustomer: async (customerData) => {
    const res = await fetch(`${API_BASE}/customers`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(customerData)
    });
    return res.json();
  },

  updateCustomer: async (id, customerData) => {
    const res = await fetch(`${API_BASE}/customers/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(customerData)
    });
    return res.json();
  },

  deleteCustomer: async (id) => {
    const res = await fetch(`${API_BASE}/customers/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  // Products
  getProducts: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/products${query ? `?${query}` : ''}`);
    return res.json();
  },

  createProduct: async (productData) => {
    const res = await fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData)
    });
    return res.json();
  },

  updateProduct: async (id, productData) => {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData)
    });
    return res.json();
  },

  deleteProduct: async (id) => {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  bulkDeleteProducts: async (ids) => {
    const res = await fetch(`${API_BASE}/products/bulk-delete`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ ids })
    });
    return res.json();
  },

  // Categories
  getCategories: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/categories${query ? `?${query}` : ''}`);
    return res.json();
  },

  createCategory: async (categoryData) => {
    const res = await fetch(`${API_BASE}/categories`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(categoryData)
    });
    return res.json();
  },

  updateCategory: async (id, categoryData) => {
    const res = await fetch(`${API_BASE}/categories/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(categoryData)
    });
    return res.json();
  },

  deleteCategory: async (id) => {
    const res = await fetch(`${API_BASE}/categories/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  // Collections
  getCollections: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/collections${query ? `?${query}` : ''}`);
    return res.json();
  },

  createCollection: async (collectionData) => {
    const res = await fetch(`${API_BASE}/collections`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(collectionData)
    });
    return res.json();
  },

  updateCollection: async (id, collectionData) => {
    const res = await fetch(`${API_BASE}/collections/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(collectionData)
    });
    return res.json();
  },

  deleteCollection: async (id) => {
    const res = await fetch(`${API_BASE}/collections/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  // Orders
  getOrders: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/orders${query ? `?${query}` : ''}`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  getOrderById: async (id) => {
    const res = await fetch(`${API_BASE}/orders/${id}`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  updateOrderStatus: async (id, status, paymentStatus) => {
    const res = await fetch(`${API_BASE}/orders/${id}/status`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status, paymentStatus })
    });
    return res.json();
  },

  updateDeliveryTracking: async (id, trackingData) => {
    const res = await fetch(`${API_BASE}/orders/${id}/tracking`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(trackingData)
    });
    return res.json();
  },

  // Returns
  getReturns: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/returns${query ? `?${query}` : ''}`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  getReturnById: async (id) => {
    const res = await fetch(`${API_BASE}/returns/${id}`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  updateReturnStatus: async (id, status, inspectionNotes) => {
    const res = await fetch(`${API_BASE}/returns/${id}/status`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status, inspectionNotes })
    });
    return res.json();
  },

  // Dashboard Stats
  getDashboardStats: async () => {
    const res = await fetch(`${API_BASE}/dashboard/stats`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  // Image Upload
  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    const token = localStorage.getItem('aleyna_admin_token');
    const res = await fetch(`${API_BASE}/upload`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData
    });
    return res.json();
  },

  // Newsletter Subscribers
  getNewsletterSubscribers: async (search = '') => {
    const query = search ? `?search=${encodeURIComponent(search)}` : '';
    const res = await fetch(`${API_BASE}/newsletter/subscribers${query}`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  deleteNewsletterSubscriber: async (id) => {
    const res = await fetch(`${API_BASE}/newsletter/subscribers/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  }
};

