export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'todo' | 'in-progress' | 'completed' | 'blocked';
  category: string;
  tags: string[];
  estimatedTime: number; // in minutes
  actualTime: number; // in minutes
  aiRecommendation?: string;
  subtasks: Subtask[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface AIRecommendation {
  taskId: string;
  reason: string;
  confidence: number;
  suggestedPriority: Task['priority'];
  estimatedDuration: number;
  bestTimeToStart: Date;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  preferences: {
    theme: 'light' | 'dark';
    workingHours: { start: number; end: number };
    breakDuration: number;
  };
}

export interface DashboardStats {
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  overdueTasks: number;
  completionRate: number;
}
