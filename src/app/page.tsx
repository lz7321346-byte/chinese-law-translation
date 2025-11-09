'use client';

import { useState, FormEvent } from 'react';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle search
    console.log('Searching for:', searchTerm);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-16 z-0 bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Title */}
          <h1 className="text-3xl font-bold text-center text-pink-600 mb-6">
            在线词典
          </h1>

          {/* Search form */}
          <form onSubmit={handleSubmit}>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="请输入搜索关键词"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors disabled:opacity-50"
              >
                搜索
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Main content area - currently empty like the original */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search results would go here */}
      </div>
    </div>
  );
}
