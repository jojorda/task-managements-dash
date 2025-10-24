export interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  priority?: 'low' | 'medium' | 'high';
  startDate?: string;
  endDate?: string;
  pic?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high';
  startDate?: string;
  endDate?: string;
  pic?: string;
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  completed?: boolean;
  priority?: 'low' | 'medium' | 'high';
  startDate?: string;
  endDate?: string;
  pic?: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}
