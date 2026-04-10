'use client';

import { useState } from 'react';
import TaskChecklist from './TaskChecklist';
import SnakeGame from './SnakeGame';

type AppView = 'menu' | 'checklist' | 'snake';

export default function AppHome() {
  const [view, setView] = useState<AppView>('menu');

  if (view === 'checklist') {
    return (
      <div>
        <button
          onClick={() => setView('menu')}
          className="fixed top-4 left-4 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors z-50"
        >
          ← Back to Menu
        </button>
        <TaskChecklist />
      </div>
    );
  }

  if (view === 'snake') {
    return (
      <div>
        <button
          onClick={() => setView('menu')}
          className="fixed top-4 left-4 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors z-50"
        >
          ← Back to Menu
        </button>
        <SnakeGame />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-2xl p-12 text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">
            ✨ App Hub
          </h1>
          <p className="text-gray-600 mb-12 text-lg">
            Choose an activity to get started
          </p>

          <div className="space-y-4">
            <button
              onClick={() => setView('checklist')}
              className="w-full px-8 py-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold text-xl rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <span className="text-3xl mr-3">✓</span>
              Task Checklist
            </button>

            <button
              onClick={() => setView('snake')}
              className="w-full px-8 py-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold text-xl rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <span className="text-3xl mr-3">🐍</span>
              Snake Game
            </button>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              💡 Tip: Switch between apps anytime using the back button!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
