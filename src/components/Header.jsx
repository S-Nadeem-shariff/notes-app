import React from 'react';
import { Search, Plus } from 'lucide-react';

export default function Header({ searchQuery, setSearchQuery, activeTab, onOpenModal }) {
  return (
    <header className="bg-white border-b border-slate-200 p-4 flex items-center justify-between gap-4">
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search by title, content, or tag..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2 bg-slate-100 border border-transparent rounded-lg text-sm focus:outline-none focus:bg-white focus:border-indigo-500 transition"
        />
      </div>

      {activeTab === 'active' && (
        <button
          onClick={() => onOpenModal()}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition shadow-sm"
        >
          <Plus className="w-4 h-4" /> Add Note
        </button>
      )}
    </header>
  );
}