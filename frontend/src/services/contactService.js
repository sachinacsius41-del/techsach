import api from './api';
const contactService = {
  submit: (payload) => api.post('/contact', payload),
  stats: () => api.get('/contact/admin/stats'),
  list: (params) => api.get('/contact/admin', { params }),
  get: (id) => api.get(`/contact/admin/${id}`),
  update: (id, payload) => api.patch(`/contact/admin/${id}`, payload),
  remove: (id) => api.delete(`/contact/admin/${id}`),
  login: (payload) => api.post('/auth/login', payload),
  me: () => api.get('/auth/me'),
};
export default contactService;
