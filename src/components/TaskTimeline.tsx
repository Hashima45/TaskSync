import React from 'react';
import { Calendar, AlertCircle } from 'lucide-react';
import { Task } from '@/types';
import { getDaysUntilDue, formatDate } from '@/utils/taskUtils';

interface TaskTimelineProps {
  tasks: Task[];
}

const TaskTimeline: React.FC<TaskTimelineProps> = ({ tasks }) => {
  // Group tasks by date
  const tasksByDate = new Map<string, Task[]>();
  
  const upcomingTasks = tasks
    .filter(t => t.status !== 'completed')
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  upcomingTasks.forEach(task => {
    const dateKey = formatDate(task.dueDate);
    if (!tasksByDate.has(dateKey)) {
      tasksByDate.set(dateKey, []);
    }
    tasksByDate.get(dateKey)!.push(task);
  });

  if (upcomingTasks.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6 text-center">
        <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-600 font-medium">No upcoming tasks</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="w-5 h-5 text-indigo-600" />
        <h2 className="text-xl font-bold text-gray-800">Upcoming Tasks</h2>
      </div>

      <div className="space-y-4">
        {Array.from(tasksByDate.entries()).map(([date, dateTasks]) => {
          const daysUntil = getDaysUntilDue(new Date(dateTasks[0].dueDate));
          const isOverdue = daysUntil < 0;
          const isToday = daysUntil === 0;
          const isTomorrow = daysUntil === 1;

          return (
            <div key={date}>
              <div className={`flex items-center gap-2 mb-2 ${
                isOverdue ? 'text-red-600' : isToday ? 'text-orange-600' : 'text-gray-700'
              }`}>
                <span className="font-bold text-lg">{date}</span>
                {isOverdue && <AlertCircle className="w-4 h-4" />}
                <span className="text-sm font-medium">
                  {isOverdue ? `(${Math.abs(daysUntil)} days overdue)` : isToday ? '(Today)' : isTomorrow ? '(Tomorrow)' : `(in ${daysUntil} days)`}
                </span>
              </div>
              <div className="ml-4 space-y-2 border-l-2 border-gray-200 pl-4">
                {dateTasks.map(task => (
                  <div 
                    key={task.id}
                    className={`p-2 rounded-lg text-sm ${
                      isOverdue ? 'bg-red-50 text-red-700' : 'bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className="font-semibold">{task.title}</div>
                    <div className="text-xs mt-1">
                      Priority: <span className="font-semibold">{task.priority}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TaskTimeline;
