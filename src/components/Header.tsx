import React from 'react';
import { Sparkles, ListTodo } from 'lucide-react';

interface HeaderProps {
  onScheduleClick?: () => void;
  onAllTasksClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onScheduleClick, onAllTasksClick }) => {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const userName = 'Ken';

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{greeting}, {userName} 👋</h1>
            <p className="text-gray-500 text-sm mt-1">Here's your intelligent task overview for today</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onScheduleClick}
              className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
            >
              <Sparkles className="w-5 h-5" />
              AI Schedule
            </button>
            <button
              onClick={onAllTasksClick}
              className="flex items-center gap-2 bg-white text-gray-700 px-6 py-2 rounded-lg font-semibold border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              <ListTodo className="w-5 h-5" />
              All Tasks
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
