import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Note {
  id: string;
  title: string;
  content: string;
  date: number;
}

export const NotepadApp: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('pixel_os_notes');
    return saved ? JSON.parse(saved) : [
      { id: '1', title: 'Welcome to Notepad', content: 'Create your brilliant ideas here!', date: Date.now() }
    ];
  });
  const [editing, setEditing] = useState<Note | null>(null);

  const saveNote = (title: string, content: string) => {
    const newNote = editing?.id 
      ? { ...editing, title, content, date: Date.now() }
      : { id: Math.random().toString(36).substr(2, 9), title, content, date: Date.now() };

    const updated = editing?.id 
      ? notes.map(n => n.id === editing.id ? newNote : n)
      : [newNote, ...notes];

    setNotes(updated);
    localStorage.setItem('pixel_os_notes', JSON.stringify(updated));
    setEditing(null);
  };

  return (
    <div className="p-6 text-white h-full relative">
      <AnimatePresence mode="wait">
        {!editing ? (
          <motion.div 
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4 pb-20"
          >
            <h2 className="text-2xl font-bold mb-6">Notes</h2>
            {notes.map(note => (
              <button
                key={note.id}
                onClick={() => setEditing(note)}
                className="w-full p-4 bg-white/5 rounded-2xl text-left border border-white/5 hover:bg-white/10 transition-all"
              >
                <h3 className="font-semibold text-lg">{note.title || 'Untitled'}</h3>
                <p className="text-sm opacity-60 line-clamp-1 mt-1">{note.content}</p>
                <p className="text-[10px] opacity-40 mt-2 uppercase tracking-wide">
                  {new Date(note.date).toLocaleDateString()}
                </p>
              </button>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="edit"
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className="flex flex-col h-full gap-4"
          >
            <div className="flex justify-between items-center">
              <button 
                onClick={() => setEditing(null)}
                className="text-yellow-500 font-medium flex items-center gap-1"
              >
                <Icons.ChevronLeft size={18} /> Notes
              </button>
              <button 
                onClick={() => {
                   const title = (document.getElementById('note-title') as HTMLInputElement).value;
                   const content = (document.getElementById('note-content') as HTMLTextAreaElement).value;
                   saveNote(title, content);
                }}
                className="bg-yellow-500 text-slate-900 px-4 py-1.5 rounded-full font-bold text-sm"
              >
                Save
              </button>
            </div>
            <input 
              id="note-title"
              defaultValue={editing.title}
              placeholder="Title"
              className="bg-transparent text-2xl font-bold outline-none placeholder:opacity-30"
            />
            <textarea 
              id="note-content"
              defaultValue={editing.content}
              placeholder="Start writing..."
              className="bg-transparent flex-1 resize-none outline-none text-lg opacity-80 leading-relaxed placeholder:opacity-30"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {!editing && (
        <button 
          onClick={() => setEditing({ id: '', title: '', content: '', date: Date.now() })}
          className="fixed bottom-8 right-8 w-14 h-14 bg-yellow-500 rounded-full flex items-center justify-center text-slate-900 shadow-xl shadow-yellow-500/20 active:scale-90 transition-all z-10"
        >
          <Icons.Plus size={28} />
        </button>
      )}
    </div>
  );
};
