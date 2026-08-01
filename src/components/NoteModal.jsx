import React from 'react';
import { X } from 'lucide-react';

export default function NoteModal({
  currentNote,
  setCurrentNote,
  tagInput,
  setTagInput,
  onSaveNote,
  onAddTag,
  onRemoveTag,
  onClose
}) {
  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <h3 className="font-semibold text-slate-800">
            {currentNote.id ? 'Edit Note' : 'Create Note'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSaveNote} className="p-4 space-y-4 flex-1">
          <input
            type="text"
            placeholder="Title"
            value={currentNote.title || ''}
            onChange={(e) => setCurrentNote({ ...currentNote, title: e.target.value })}
            className="w-full text-lg font-medium border-none focus:outline-none placeholder-slate-400"
          />

          <textarea
            placeholder="Take a note..."
            rows="5"
            value={currentNote.content || ''}
            onChange={(e) => setCurrentNote({ ...currentNote, content: e.target.value })}
            className="w-full resize-none border-none focus:outline-none text-slate-600 placeholder-slate-400 text-sm"
          ></textarea>

          <div className="space-y-2 border-t border-slate-100 pt-3">
            <div className="flex flex-wrap gap-1.5">
              {(currentNote.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1"
                >
                  #{tag}
                  <button type="button" onClick={() => onRemoveTag(tag)} className="hover:text-indigo-800">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add tag and press Enter"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    onAddTag(e);
                  }
                }}
                className="bg-slate-100 px-3 py-1.5 rounded-lg text-xs flex-1 focus:outline-none focus:bg-slate-200 transition"
              />
              <button
                type="button"
                onClick={onAddTag}
                className="bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-slate-300 transition"
              >
                Add
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Save Note
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}