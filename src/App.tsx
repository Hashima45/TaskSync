import { useState, useEffect } from 'react';
import { Task, DashboardStats } from '@/types';
import { useTaskStore } from '@/store/taskStore';
import { calculateCompletionRate } from '@/utils/taskUtils';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import DashboardStatistics from '@/components/DashboardStatistics';
import AIRecommendations from '@/components/AIRecommendations';
import TaskTimeline from '@/components/TaskTimeline';
import './App.css';

type FilterType = 'all' | 'todo' | 'in-progress' | 'completed' | 'blocked';

function App() {
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [filter, setFilter] = useState<FilterType>('all');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [dashboardStats, setDashboardStats] = useState<DashboardStats>({
    totalTasks: 0,
    completedTasks: 0,
    inProgressTasks: 0,
    overdueTasks: 0,
    completionRate: 0,
  });

  const { tasks, recommendations, addTask, updateTask, deleteTask, generateRecommendations } =
    useTaskStore();

  // Initialize with some sample data
  useEffect(() => {
    if (tasks.length === 0) {
      const sampleTasks: Task[] = [
        {
          id: '1',
          title: 'Design new dashboard UI',
          description: 'Create mockups and wireframes for the new dashboard interface',
          dueDate: new Date(Date.now() + 86400000 * 2),
          priority: 'high',
          status: 'in-progress',
          category: 'Design',
          tags: ['ui', 'design', 'frontend'],
          estimatedTime: 480,
          actualTime: 0,
          subtasks: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          title: 'Review team pull requests',
          description: 'Review and approve pending pull requests',
          dueDate: new Date(Date.now() + 3600000),
          priority: 'medium',
          status: 'todo',
          category: 'Development',
          tags: ['code-review', 'github'],
          estimatedTime: 60,
          actualTime: 0,
          subtasks: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '3',
          title: 'Database optimization',
          description: 'Optimize slow queries in production database',
          dueDate: new Date(Date.now() + 86400000 * 5),
          priority: 'high',
          status: 'todo',
          category: 'Backend',
          tags: ['database', 'performance'],
          estimatedTime: 240,
          actualTime: 0,
          subtasks: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      sampleTasks.forEach((task) => addTask(task));
    }
  }, []);

  // Update dashboard statistics
  useEffect(() => {
    const completed = tasks.filter((t) => t.status === 'completed').length;
    const inProgress = tasks.filter((t) => t.status === 'in-progress').length;
    const overdue = tasks.filter((t) => {
      const now = new Date();
      return new Date(t.dueDate) < now && t.status !== 'completed';
    }).length;

    setDashboardStats({
      totalTasks: tasks.length,
      completedTasks: completed,
      inProgressTasks: inProgress,
      overdueTasks: overdue,
      completionRate: calculateCompletionRate(tasks),
    });

    // Generate AI recommendations
    generateRecommendations();
  }, [tasks, generateRecommendations]);

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleFormSubmit = (taskData: Partial<Task>) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      const newTask: Task = {
        id: Math.random().toString(36).substr(2, 9),
        title: taskData.title || '',
        description: taskData.description || '',
        dueDate: taskData.dueDate || new Date(),
        priority: taskData.priority || 'medium',
        status: taskData.status || 'todo',
        category: taskData.category || '',
        tags: taskData.tags || [],
        estimatedTime: taskData.estimatedTime || 30,
        actualTime: 0,
        subtasks: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      addTask(newTask);
    }
    setShowForm(false);
  };

  const handleDeleteTask = (id: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(id);
    }
  };

  const handleStatusChange = (id: string, status: Task['status']) => {
    updateTask(id, { status });
  };

  const handleApplyRecommendation = (recommendation: typeof recommendations[0]) => {
    const task = tasks.find((t) => t.id === recommendation.taskId);
    if (task) {
      updateTask(task.id, {
        priority: recommendation.suggestedPriority,
        status: 'in-progress',
      });
    }
  };

  const handleScheduleClick = () => {
    // Show AI Schedule view
    alert('AI Schedule feature coming soon!');
  };

  const handleAllTasksClick = () => {
    setFilter('all');
  };

  const pendingTasks = tasks.filter((t) => t.status === 'todo').length;

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />
      
      <div className="lg:ml-64 pt-16 lg:pt-0">
        <Header onScheduleClick={handleScheduleClick} onAllTasksClick={handleAllTasksClick} />

        <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          {/* Statistics */}
          <DashboardStatistics stats={dashboardStats} pendingTasks={pendingTasks} />

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Tasks and Timeline */}
            <div className="lg:col-span-2 space-y-6">
              {/* AI Recommendations */}
              <AIRecommendations
                recommendations={recommendations}
                onApplyRecommendation={handleApplyRecommendation}
              />

              {/* Task List */}
              <TaskList
                tasks={tasks}
                filter={filter}
                onFilterChange={setFilter}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                onStatusChange={handleStatusChange}
              />
            </div>

            {/* Right Column - Timeline */}
            <div>
              <TaskTimeline tasks={tasks} />
            </div>
          </div>
        </main>
      </div>

      {/* Task Form Modal */}
      {showForm && (
        <TaskForm
          onSubmit={handleFormSubmit}
          onClose={() => setShowForm(false)}
          initialTask={editingTask}
        />
      )}
    </div>
  );
}

export default App;
