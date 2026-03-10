import { create } from 'zustand';
import { Task, AIRecommendation, UserProfile } from '@/types';

interface TaskStore {
  tasks: Task[];
  recommendations: AIRecommendation[];
  user: UserProfile | null;
  
  // Task actions
  addTask: (task: Task) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  getTasks: () => Task[];
  getTaskById: (id: string) => Task | undefined;
  
  // Recommendations
  generateRecommendations: () => void;
  getRecommendations: () => AIRecommendation[];
  
  // User
  setUser: (user: UserProfile) => void;
  getUser: () => UserProfile | null;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  recommendations: [],
  user: null,

  addTask: (task: Task) => {
    set((state) => ({
      tasks: [...state.tasks, { ...task, id: generateId() }],
    }));
  },

  updateTask: (id: string, updates: Partial<Task>) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, ...updates, updatedAt: new Date() } : task
      ),
    }));
  },

  deleteTask: (id: string) => {
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    }));
  },

  getTasks: () => get().tasks,

  getTaskById: (id: string) => {
    return get().tasks.find((task) => task.id === id);
  },

  generateRecommendations: () => {
    const tasks = get().tasks;
    const recommendations: AIRecommendation[] = [];

    // AI Algorithm: Recommend high-priority overdue tasks
    tasks.forEach((task) => {
      if (task.status !== 'completed') {
        const now = new Date();
        const daysUntilDue = Math.floor(
          (new Date(task.dueDate).getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
        );

        if (daysUntilDue <= 2) {
          recommendations.push({
            taskId: task.id,
            reason: daysUntilDue < 0 ? 'Task is overdue' : 'Task due soon',
            confidence: Math.min(0.95, (2 - daysUntilDue) * 0.3 + 0.65),
            suggestedPriority: 'urgent',
            estimatedDuration: task.estimatedTime,
            bestTimeToStart: new Date(now.getTime() + 1000 * 60 * 30),
          });
        } else if (task.priority === 'high' && task.status === 'todo') {
          recommendations.push({
            taskId: task.id,
            reason: 'High priority task not started',
            confidence: 0.8,
            suggestedPriority: 'high',
            estimatedDuration: task.estimatedTime,
            bestTimeToStart: new Date(now.getTime() + 1000 * 60 * 60),
          });
        }
      }
    });

    set({ recommendations: recommendations.slice(0, 5) });
  },

  getRecommendations: () => get().recommendations,

  setUser: (user: UserProfile) => {
    set({ user });
  },

  getUser: () => get().user,
}));
