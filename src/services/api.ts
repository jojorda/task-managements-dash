import axios from 'axios';
import { Task, CreateTaskRequest, UpdateTaskRequest, ApiResponse } from '../types/task';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const taskApi = {
  // Get all tasks
  getTasks: async (): Promise<Task[]> => {
    const response = await api.get<ApiResponse<Task[]>>('/tasks');
    return response.data.data;
  },

  // Get task by ID
  getTask: async (id: number): Promise<Task> => {
    const response = await api.get<ApiResponse<Task>>(`/tasks/${id}`);
    return response.data.data;
  },

  // Create new task
  createTask: async (taskData: CreateTaskRequest): Promise<Task> => {
    const response = await api.post<ApiResponse<Task>>('/tasks', taskData);
    return response.data.data;
  },

  // Update task
  updateTask: async (id: number, taskData: UpdateTaskRequest): Promise<Task> => {
    const response = await api.put<ApiResponse<Task>>(`/tasks/${id}`, taskData);
    return response.data.data;
  },

  // Delete task
  deleteTask: async (id: number): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },

  // Toggle task completion status
  toggleTask: async (id: number): Promise<Task> => {
    const task = await taskApi.getTask(id);
    return taskApi.updateTask(id, { completed: !task.completed });
  },
};

export default api;
