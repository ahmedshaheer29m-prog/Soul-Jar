import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit2, Calendar, Save, X, Search, ChevronRight, ChevronLeft, Book } from 'lucide-react';
import { format } from 'date-fns';

interface JournalEntry {
  id: string;
  date: number;
  content: string;
  mood?: string;
}

export const Journal: React.FC = () => {
  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    try {
      const saved = localStorage.getItem('souljar_journal');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [currentContent, setCurrentContent] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('souljar_journal', JSON.stringify(entries));
  }, [entries]);

  const handleSave = () => {
    if (!currentContent.trim()) return;

    if (editingId) {
      setEntries(prev => prev.map(entry => 
        entry.id === editingId ? { ...entry, content: currentContent } : entry
      ));
      setEditingId(null);
    } else {
      const newEntry: JournalEntry = {
        id: Date.now().toString(),
        date: Date.now(),
        content: currentContent,
      };
      setEntries(prev => [newEntry, ...prev]);
      setIsAdding(false);
    }
    setCurrentContent('');
  };

  const deleteEntry = (id: string) => {
    if (window.confirm('Are you sure you want to delete this reflection?')) {
      setEntries(prev => prev.filter(e => e.id !== id));
    }
  };

  const startEdit = (entry: JournalEntry) => {
    setEditingId(entry.id);
    setCurrentContent(entry.content);
    setIsAdding(true);
  };

  const filteredEntries = entries.filter(e => 
    e.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Group entries by month
  const groupedEntries: { [key: string]: JournalEntry[] } = {};
  filteredEntries.forEach(entry => {
    const month = format(entry.date, 'MMMM yyyy');
    if (!groupedEntries[month]) groupedEntries[month] = [];
    groupedEntries[month].push(entry);
  });

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-serif italic" style={{ color: 'var(--text-primary)' }}>Soul Journal</h2>
        <p className="text-sm opacity-40" style={{ color: 'var(--text-primary)' }}>Reflect on your spiritual journey</p>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-30" style={{ color: 'var(--text-primary)' }} />
          <input 
            type="text"
            placeholder="Search reflections..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full glass-card rounded-2xl py-3 pl-10 pr-4 text-xs focus:outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
        </div>
        <button 
          onClick={() => {
            setIsAdding(true);
            setEditingId(null);
            setCurrentContent('');
          }}
          className="p-3 bg-soul-ink text-white rounded-2xl shadow-lg shadow-soul-ink/20 hover:bg-soul-ink/80 transition-all"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-8 pr-2 scrollbar-hide">
        {Object.keys(groupedEntries).length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-30 py-20" style={{ color: 'var(--text-primary)' }}>
            <Book className="w-16 h-16" strokeWidth={1} />
            <p className="text-sm font-medium">No reflections yet. Start your journey today.</p>
          </div>
        ) : (
          Object.entries(groupedEntries).map(([month, monthEntries]) => (
            <div key={month} className="space-y-4">
              <h3 className="text-[10px] font-bold opacity-30 uppercase tracking-[0.2em] ml-2" style={{ color: 'var(--text-primary)' }}>
                {month}
              </h3>
              <div className="space-y-4">
                {monthEntries.map((entry) => (
                  <motion.div
                    key={entry.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card rounded-3xl p-6 space-y-4 relative group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[10px] font-bold opacity-30 uppercase tracking-widest" style={{ color: 'var(--text-primary)' }}>
                        <Calendar className="w-3 h-3" />
                        <span>{format(entry.date, 'EEEE, do')}</span>
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => startEdit(entry)}
                          className="p-2 opacity-20 hover:opacity-100 transition-colors"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => deleteEntry(entry.id)}
                          className="p-2 opacity-20 hover:text-red-400 transition-colors"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm opacity-70 leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--text-primary)' }}>
                      {entry.content}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 sm:p-6 bg-soul-ink/20 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="glass-card w-full max-w-lg rounded-[2.5rem] p-8 space-y-6 overflow-hidden relative"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-serif italic" style={{ color: 'var(--text-primary)' }}>
                  {editingId ? 'Edit Reflection' : 'Daily Reflection'}
                </h3>
                <button 
                  onClick={() => setIsAdding(false)}
                  className="p-2 rounded-full bg-soul-ink/5 hover:bg-soul-ink/10 transition-colors"
                >
                  <X className="w-5 h-5 opacity-40" style={{ color: 'var(--text-primary)' }} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="text-[10px] font-bold opacity-30 uppercase tracking-widest flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                  <Calendar className="w-3 h-3" />
                  {format(editingId ? entries.find(e => e.id === editingId)?.date || Date.now() : Date.now(), 'MMMM do, yyyy')}
                </div>
                <textarea
                  autoFocus
                  value={currentContent}
                  onChange={(e) => setCurrentContent(e.target.value)}
                  placeholder="How was your spiritual day? What are you grateful for? What can you improve, In Sha Allah?"
                  className="w-full h-48 bg-white/10 border border-white/10 rounded-3xl p-6 text-sm focus:outline-none focus:ring-2 ring-pastel-blue/30 resize-none"
                  style={{ color: 'var(--text-primary)' }}
                />
              </div>

              <button
                onClick={handleSave}
                disabled={!currentContent.trim()}
                className={`w-full py-4 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg ${
                  currentContent.trim() 
                    ? 'bg-soul-ink text-white hover:bg-soul-ink/80 shadow-soul-ink/20' 
                    : 'bg-soul-ink/10 text-soul-ink/20 cursor-not-allowed'
                }`}
              >
                <Save className="w-4 h-4" />
                {editingId ? 'Update Reflection' : 'Save Reflection'}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
