import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Task, CreateTaskRequest } from '../types/task';
import { taskApi } from '../services/api';
import { mockTasks } from '../data/mockData';

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  success: string | null;
}

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
  success: null,
};

// Async thunks
export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (_, { rejectWithValue }) => {
    try {
      const tasks = await taskApi.getTasks();
      return tasks;
    } catch (error: any) {
      // Return mock data when API is not available
      console.warn('API not available, using mock data:', error.message);
      return mockTasks;
    }
  }
);

export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (taskData: CreateTaskRequest, { rejectWithValue }) => {
    try {
      const task = await taskApi.createTask(taskData);
      return task;
    } catch (error: any) {
      // Create a mock task for demo purposes when API is not available
      console.warn('API not available, creating mock task:', error.message);
      const mockTask: Task = {
        id: Date.now(),
        title: taskData.title,
        description: taskData.description || '',
        completed: false,
        priority: taskData.priority || 'medium',
        startDate: taskData.startDate,
        endDate: taskData.endDate,
        pic: taskData.pic,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return mockTask;
    }
  }
);

export const updateTask = createAsyncThunk(
  'tasks/updateTask',
  async ({ id, taskData }: { id: number; taskData: Partial<Task> }, { rejectWithValue, getState }) => {
    try {
      const task = await taskApi.updateTask(id, taskData);
      return task;
    } catch (error: any) {
      // Update local state when API is not available
      console.warn('API not available, updating local state:', error.message);
      const state = getState() as any;
      const existingTask = state.tasks.tasks.find((task: Task) => task.id === id);
      if (existingTask) {
        return { ...existingTask, ...taskData, updatedAt: new Date().toISOString() };
      }
      return rejectWithValue('Task not found');
    }
  }
);

export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (id: number, { rejectWithValue }) => {
    try {
      await taskApi.deleteTask(id);
      return id;
    } catch (error: any) {
      // Return the ID to delete locally when API is not available
      console.warn('API not available, deleting locally:', error.message);
      return id;
    }
  }
);

export const toggleTask = createAsyncThunk(
  'tasks/toggleTask',
  async (id: number, { rejectWithValue, getState }) => {
    try {
      const task = await taskApi.toggleTask(id);
      return task;
    } catch (error: any) {
      // Toggle locally when API is not available
      console.warn('API not available, toggling locally:', error.message);
      const state = getState() as any;
      const existingTask = state.tasks.tasks.find((task: Task) => task.id === id);
      if (existingTask) {
        return { ...existingTask, completed: !existingTask.completed, updatedAt: new Date().toISOString() };
      }
      return rejectWithValue('Task not found');
    }
  }
);

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch tasks
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action: PayloadAction<Task[]>) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create task
      .addCase(createTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTask.fulfilled, (state, action: PayloadAction<Task>) => {
        state.loading = false;
        state.tasks.push(action.payload);
        state.success = 'Task created successfully!';
      })
      .addCase(createTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update task
      .addCase(updateTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTask.fulfilled, (state, action: PayloadAction<Task>) => {
        state.loading = false;
        const index = state.tasks.findIndex(task => task.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
        state.success = 'Task updated successfully!';
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete task
      .addCase(deleteTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTask.fulfilled, (state, action: PayloadAction<number>) => {
        state.loading = false;
        state.tasks = state.tasks.filter(task => task.id !== action.payload);
        state.success = 'Task deleted successfully!';
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Toggle task
      .addCase(toggleTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(toggleTask.fulfilled, (state, action: PayloadAction<Task>) => {
        state.loading = false;
        const index = state.tasks.findIndex(task => task.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
        state.success = `Task marked as ${action.payload.completed ? 'completed' : 'incomplete'}!`;
      })
      .addCase(toggleTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, clearSuccess } = taskSlice.actions;
export default taskSlice.reducer;
