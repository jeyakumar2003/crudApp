import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


export const itemAPI = {
  createItem: (itemData) => api.post('/items', itemData),
  
  getItems: (params) => api.get('/items', { params }),
  
  getItem: (id) => api.get(`/items/${id}`),
  
  updateItem: (id, itemData) => api.put(`/items/${id}`, itemData),
  
  deleteItem: (id) => api.delete(`/items/${id}`),
};

export default api; 