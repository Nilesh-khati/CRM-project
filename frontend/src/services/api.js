const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Get token from localStorage
const getToken = () => {
  return localStorage.getItem('token');
};

// Set token in localStorage
const setToken = (token) => {
  localStorage.setItem('token', token);
};

// Remove token from localStorage
const removeToken = () => {
  localStorage.removeItem('token');
};

// Make API request with authentication
const apiRequest = async (endpoint, options = {}) => {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// Auth API
export const authAPI = {
  register: async (name, email, password) => {
    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  login: async (email, password) => {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  logout: () => {
    removeToken();
  },
};

// User API
export const userAPI = {
  getProfile: async () => {
    return await apiRequest('/users/profile');
  },

  updateProfile: async (profileData) => {
    return await apiRequest('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  },
};

// Leads API
export const leadsAPI = {
  getAll: async () => {
    return await apiRequest('/leads');
  },

  getById: async (id) => {
    return await apiRequest(`/leads/${id}`);
  },

  create: async (leadData) => {
    return await apiRequest('/leads', {
      method: 'POST',
      body: JSON.stringify(leadData),
    });
  },

  update: async (id, leadData) => {
    return await apiRequest(`/leads/${id}`, {
      method: 'PUT',
      body: JSON.stringify(leadData),
    });
  },

  delete: async (id) => {
    return await apiRequest(`/leads/${id}`, {
      method: 'DELETE',
    });
  },

  getCount: async () => {
    return await apiRequest('/leads/stats/count');
  },
};

// Employees API
export const employeesAPI = {
  getAll: async () => {
    return await apiRequest('/employees');
  },

  getById: async (id) => {
    return await apiRequest(`/employees/${id}`);
  },

  create: async (employeeData) => {
    return await apiRequest('/employees', {
      method: 'POST',
      body: JSON.stringify(employeeData),
    });
  },

  update: async (id, employeeData) => {
    return await apiRequest(`/employees/${id}`, {
      method: 'PUT',
      body: JSON.stringify(employeeData),
    });
  },

  delete: async (id) => {
    return await apiRequest(`/employees/${id}`, {
      method: 'DELETE',
    });
  },

  getCount: async () => {
    return await apiRequest('/employees/stats/count');
  },
};

export { getToken, setToken, removeToken };





