import React from 'react';
import { Pin, Archive, Trash2, RotateCcw, Edit2 } from 'lucide-react';

export default function NoteCard({
  note,
  activeTab,
  onEdit,
  onTogglePin,
  onToggleArchive,
  onMoveToTrash,
  onRestore,
  onDeletePermanent
}) {
  return (
    <div
      onClick={activeTab !== 'trash' ? onEdit : undefined}
      className={`bg-white rounded-xl p-4 border transition-all duration-200 flex flex-col justify-between group shadow-sm hover:shadow-md ${
        note.pinned ? 'border-indigo-200 bg-indigo-50/20' : 'border-slate-200'
      } ${activeTab !== 'trash' ? 'cursor-pointer' : ''}`}
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-slate-800 line-clamp-1">
            {note.title || 'Untitled'}
          </h3>
          {activeTab !== 'trash' && (
            <button
              onClick={onTogglePin}
              className={`p-1 rounded hover:bg-slate-100 transition ${
                note.pinned ? 'text-indigo-600 fill-indigo-600' : 'text-slate-400'
              }`}
              title={note.pinned ? 'Unpin' : 'Pin'}
            >
              <Pin className="w-4 h-4" />
            </button>
          )}
        </div>

        <p className="text-slate-600 text-xs line-clamp-4 whitespace-pre-wrap mb-4">
          {note.content}
        </p>
      </div>

      <div>
        {note.tags && note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {note.tags.map((tag) => (
              <span
                key={tag}
                className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-slate-400">
          <span className="text-[10px] text-slate-400">{note.createdAt}</span>

          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {activeTab === 'trash' ? (
              <>
                <button
                  onClick={onRestore}
                  className="p-1 hover:text-indigo-600 hover:bg-slate-100 rounded"
                  title="Restore"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={onDeletePermanent}
                  className="p-1 hover:text-red-600 hover:bg-slate-100 rounded"
                  title="Delete permanently"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={onEdit}
                  className="p-1 hover:text-indigo-600 hover:bg-slate-100 rounded"
                  title="Edit"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={onToggleArchive}
                  className="p-1 hover:text-indigo-600 hover:bg-slate-100 rounded"
                  title={note.archived ? 'Unarchive' : 'Archive'}
                >
                  <Archive className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={onMoveToTrash}
                  className="p-1 hover:text-red-600 hover:bg-slate-100 rounded"
                  title="Move to trash"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}