// src/services/api.js
import axios from 'axios';

// Criamos uma 'instância' do axios apontando para o nosso backend
const apiClient = axios.create({
  baseURL: 'http://localhost:3000/api', // A URL do backend
  headers: {
    'Content-type': 'application/json',
  },
});

// Exportamos os métodos que nosso componente Vue usará
export default {
  getTasks() {
    return apiClient.get('/tasks');
  },
  addTask(title) {
    return apiClient.post('/tasks', { title: title });
  },
  updateTask(id, completed) {
    return apiClient.put(`/tasks/${id}`, { completed: completed });
  },
  deleteTask(id) {
    return apiClient.delete(`/tasks/${id}`);
  },
};