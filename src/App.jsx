import React, { useState, useEffect } from 'react';
import { Inbox } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import NoteCard from './components/NoteCard';
import NoteModal from './components/NoteModal';

const LOCAL_STORAGE_KEY = 'react_notes_app_data';

export default function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTab, setActiveTab] = useState('active');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState({
    id: null,
    title: '',
    content: '',
    tags: [],
    pinned: false,
    archived: false,
    trashed: false,
    createdAt: ''
  });
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const allTags = Array.from(
    new Set(notes.flatMap((note) => note.tags || []))
  );

  const handleOpenModal = (note = null) => {
    if (note) {
      setCurrentNote(note);
    } else {
      setCurrentNote({
        id: Date.now(),
        title: '',
        content: '',
        tags: [],
        pinned: false,
        archived: false,
        trashed: false,
        createdAt: new Date().toLocaleDateString()
      });
    }
    setTagInput('');
    setIsModalOpen(true);
  };

  const handleSaveNote = (e) => {
    e.preventDefault();
    if (!currentNote.title.trim() && !currentNote.content.trim()) return;

    setNotes((prevNotes) => {
      const exists = prevNotes.some((n) => n.id === currentNote.id);
      if (exists) {
        return prevNotes.map((n) => (n.id === currentNote.id ? currentNote : n));
      }
      return [currentNote, ...prevNotes];
    });

    setIsModalOpen(false);
  };

  const handleAddTag = (e) => {
    e.preventDefault();
    const tag = tagInput.trim().toLowerCase();
    if (tag && !currentNote.tags.includes(tag)) {
      setCurrentNote((prev) => ({
        ...prev,
        tags: [...prev.tags, tag]
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setCurrentNote((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tagToRemove)
    }));
  };

  const togglePin = (id, e) => {
    e.stopPropagation();
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
    );
  };

  const toggleArchive = (id, e) => {
    e.stopPropagation();
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, archived: !n.archived, pinned: false } : n
      )
    );
  };

  const moveToTrash = (id, e) => {
    e.stopPropagation();
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id
          ? { ...n, trashed: true, archived: false, pinned: false }
          : n
      )
    );
  };

  const restoreFromTrash = (id, e) => {
    e.stopPropagation();
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, trashed: false } : n))
    );
  };

  const deletePermanently = (id, e) => {
    e.stopPropagation();
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const filteredNotes = notes.filter((note) => {
    if (activeTab === 'active' && (note.trashed || note.archived)) return false;
    if (activeTab === 'archive' && (!note.archived || note.trashed)) return false;
    if (activeTab === 'trash' && !note.trashed) return false;

    if (selectedTag && !note.tags.includes(selectedTag)) return false;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const matchTitle = note.title.toLowerCase().includes(query);
      const matchContent = note.content.toLowerCase().includes(query);
      const matchTags = note.tags.some((t) => t.toLowerCase().includes(query));
      return matchTitle || matchContent || matchTags;
    }

    return true;
  });

  const pinnedNotes = filteredNotes.filter((n) => n.pinned);
  const otherNotes = filteredNotes.filter((n) => !n.pinned);

  return (
    <div className="flex h-screen bg-slate-100 font-sans text-slate-800">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        allTags={allTags}
        selectedTag={selectedTag}
        setSelectedTag={setSelectedTag}
      />

      <main className="flex-1 flex flex-col overflow-hidden">
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeTab={activeTab}
          onOpenModal={handleOpenModal}
        />

        <section className="flex-1 overflow-y-auto p-6">
          {filteredNotes.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400">
              <Inbox className="w-12 h-12 mb-2 stroke-[1.5]" />
              <p className="text-base font-medium">No notes found</p>
            </div>
          ) : (
            <div className="space-y-6 max-w-7xl mx-auto">
              {pinnedNotes.length > 0 && (
                <div>
                  <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    Pinned Notes ({pinnedNotes.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {pinnedNotes.map((note) => (
                      <NoteCard
                        key={note.id}
                        note={note}
                        activeTab={activeTab}
                        onEdit={() => handleOpenModal(note)}
                        onTogglePin={(e) => togglePin(note.id, e)}
                        onToggleArchive={(e) => toggleArchive(note.id, e)}
                        onMoveToTrash={(e) => moveToTrash(note.id, e)}
                        onRestore={(e) => restoreFromTrash(note.id, e)}
                        onDeletePermanent={(e) => deletePermanently(note.id, e)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {otherNotes.length > 0 && (
                <div>
                  {pinnedNotes.length > 0 && (
                    <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                      Others
                    </h2>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {otherNotes.map((note) => (
                      <NoteCard
                        key={note.id}
                        note={note}
                        activeTab={activeTab}
                        onEdit={() => handleOpenModal(note)}
                        onTogglePin={(e) => togglePin(note.id, e)}
                        onToggleArchive={(e) => toggleArchive(note.id, e)}
                        onMoveToTrash={(e) => moveToTrash(note.id, e)}
                        onRestore={(e) => restoreFromTrash(note.id, e)}
                        onDeletePermanent={(e) => deletePermanently(note.id, e)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      {isModalOpen && (
        <NoteModal
          currentNote={currentNote}
          setCurrentNote={setCurrentNote}
          tagInput={tagInput}
          setTagInput={setTagInput}
          onSaveNote={handleSaveNote}
          onAddTag={handleAddTag}
          onRemoveTag={handleRemoveTag}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}