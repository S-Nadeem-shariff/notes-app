import React from 'react';
import { FileText, Archive, Trash2, Tag } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, allTags, selectedTag, setSelectedTag }) {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col p-4">
      <h1 className="text-2xl font-bold text-indigo-600 mb-8 px-2 flex items-center gap-2">
        <FileText className="w-7 h-7" /> Notes App
      </h1>

      <nav className="flex-1 space-y-1">
        <button
          onClick={() => { setActiveTab('active'); setSelectedTag(''); }}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
            activeTab === 'active' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <FileText className="w-4 h-4" /> All Notes
        </button>

        <button
          onClick={() => { setActiveTab('archive'); setSelectedTag(''); }}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
            activeTab === 'archive' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Archive className="w-4 h-4" /> Archive
        </button>

        <button
          onClick={() => { setActiveTab('trash'); setSelectedTag(''); }}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
            activeTab === 'trash' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Trash2 className="w-4 h-4" /> Trash
        </button>

        {allTags.length > 0 && (
          <div className="pt-6">
            <h2 className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Tags
            </h2>
            <div className="space-y-1">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
                  className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-sm transition ${
                    selectedTag === tag ? 'bg-slate-200 text-slate-900 font-medium' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Tag className="w-3.5 h-3.5 text-slate-400" /> #{tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </aside>
  );
}