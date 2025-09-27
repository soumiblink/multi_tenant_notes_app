'use client';

import { useState, useEffect } from 'react';
import { Moon, Sun, Plus, Trash2, LogOut, Sparkles, Crown } from 'lucide-react';

interface User {
  id: string;
  email: string;
  role: string;
  tenant?: {
    id: string;
    slug: string;
    name: string;
    plan: string;
  };
}

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  author: {
    email: string;
  };
}

interface NotesAppProps {
  user: User;
  token: string;
  onLogout: () => void;
}

const NotesApp = ({ user, token, onLogout }: NotesAppProps) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newNote, setNewNote] = useState({ title: '', content: '' });
  const [creating, setCreating] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const fetchNotes = async () => {
    try {
      const response = await fetch('/api/notes', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch notes');
      }

      setNotes(data.notes);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to fetch notes');
    } finally {
      setLoading(false);
    }
  };

  const createNote = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newNote.title.trim()) return;

    setCreating(true);
    setError('');

    try {
      const response = await fetch('/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(newNote),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create note');
      }

      setNotes([data.note, ...notes]);
      setNewNote({ title: '', content: '' });
      setShowCreateForm(false);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to create note');
    } finally {
      setCreating(false);
    }
  };

  const deleteNote = async (noteId: string) => {
    try {
      const response = await fetch(`/api/notes/${noteId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to delete note');
      }

      setNotes(notes.filter((note) => note.id !== noteId));
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to delete note');
    }
  };

  const upgradeTenant = async () => {
    if (!user.tenant?.slug) {
      setError('Unable to upgrade: tenant information not available');
      return;
    }

    try {
      const response = await fetch(`/api/tenants/${user.tenant.slug}/upgrade`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to upgrade');
      }

      // Update user data in localStorage
      const updatedUser = {
        ...user,
        tenant: { ...user.tenant, plan: 'PRO' },
      };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Refresh the page to show updated state
      window.location.reload();
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to upgrade');
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const canCreateNote = user.tenant?.plan === 'PRO' || notes.length < 3;
  const isAtLimit = user.tenant?.plan === 'FREE' && notes.length >= 3;

  const themeClasses = {
    bg: isDark 
      ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900' 
      : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50',
    card: isDark 
      ? 'bg-gray-800/80 backdrop-blur-xl border-gray-700/50' 
      : 'bg-white/80 backdrop-blur-xl border-white/20',
    header: isDark 
      ? 'bg-gray-800/90 backdrop-blur-xl border-gray-700/50' 
      : 'bg-white/90 backdrop-blur-xl border-white/20',
    text: isDark ? 'text-gray-100' : 'text-gray-900',
    textSecondary: isDark ? 'text-gray-300' : 'text-gray-600',
    textMuted: isDark ? 'text-gray-400' : 'text-gray-500',
    input: isDark 
      ? 'bg-gray-700/50 border-gray-600 text-gray-100 placeholder-gray-400 focus:border-purple-400 focus:ring-purple-400/20' 
      : 'bg-white/50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500/20',
    button: isDark 
      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-lg shadow-purple-500/25' 
      : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg shadow-indigo-500/25',
    buttonSecondary: isDark 
      ? 'bg-gray-700/50 hover:bg-gray-600/50 text-gray-200 border-gray-600' 
      : 'bg-gray-100/50 hover:bg-gray-200/50 text-gray-700 border-gray-300',
    warning: isDark 
      ? 'bg-amber-900/20 border-amber-700/30 text-amber-200' 
      : 'bg-amber-50/80 border-amber-200/50 text-amber-800',
    error: isDark 
      ? 'bg-red-900/20 border-red-700/30 text-red-200' 
      : 'bg-red-50/80 border-red-200/50 text-red-800',
  };

  return (
    <div className={`min-h-screen transition-all duration-500 ${themeClasses.bg}`}>
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-20 animate-pulse ${
          isDark ? 'bg-purple-500' : 'bg-indigo-400'
        }`}></div>
        <div className={`absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-20 animate-pulse animation-delay-2000 ${
          isDark ? 'bg-indigo-500' : 'bg-purple-400'
        }`}></div>
        <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-10 animate-spin ${
          isDark ? 'bg-gradient-to-r from-purple-500 to-indigo-500' : 'bg-gradient-to-r from-indigo-400 to-purple-400'
        }`} style={{animationDuration: '20s'}}></div>
      </div>

      {/* Header */}
      <header className={`${themeClasses.header} shadow-2xl border-b backdrop-blur-xl relative z-10`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-xl ${isDark ? 'bg-purple-600/20' : 'bg-indigo-100'} shadow-lg`}>
                <Sparkles className={`h-6 w-6 ${isDark ? 'text-purple-400' : 'text-indigo-600'}`} />
              </div>
              <div>
                <h1 className={`text-2xl font-bold ${themeClasses.text} flex items-center gap-2`}>
                  {user.tenant?.name || 'Unknown'} Notes
                  {user.tenant?.plan === 'PRO' && (
                    <Crown className="h-5 w-5 text-yellow-500" />
                  )}
                </h1>
                <div className="flex items-center space-x-4 text-sm">
                  <span className={themeClasses.textSecondary}>{user.email}</span>
                  <span className={`capitalize ${themeClasses.textSecondary}`}>{user.role.toLowerCase()}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold shadow-lg ${
                    user.tenant?.plan === 'PRO' 
                      ? 'bg-gradient-to-r from-green-400 to-emerald-400 text-white shadow-green-400/25' 
                      : 'bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-amber-400/25'
                  }`}>
                    {user.tenant?.plan || 'FREE'} Plan
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <button
                onClick={() => setIsDark(!isDark)}
                className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                  isDark 
                    ? 'bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400' 
                    : 'bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-600'
                } shadow-lg`}
              >
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              
              {/* Logout Button */}
              <button
                onClick={onLogout}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 hover:scale-105 ${
                  isDark 
                    ? 'text-gray-300 hover:text-white hover:bg-gray-700/50' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/50'
                } shadow-lg`}
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Plan Limit Warning */}
        {isAtLimit && (
          <div className={`${themeClasses.warning} rounded-xl p-6 mb-8 shadow-xl border backdrop-blur-xl`}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <Crown className="h-5 w-5" />
                  Note limit reached
                </h3>
                <p className="opacity-90">
                  You've reached the maximum of 3 notes on the Free plan. Upgrade to Pro for unlimited notes!
                </p>
              </div>
              {user.role === 'ADMIN' && (
                <button
                  onClick={upgradeTenant}
                  className={`${themeClasses.button} text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105 transform hover:shadow-2xl`}
                >
                  Upgrade to Pro
                </button>
              )}
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className={`${themeClasses.error} rounded-xl p-6 mb-8 shadow-xl border backdrop-blur-xl`}>
            <p className="font-medium">{error}</p>
            <button
              onClick={() => setError('')}
              className="mt-2 text-sm opacity-80 hover:opacity-100 underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Create Note Button */}
        <div className="flex justify-between items-center mb-8">
          <h2 className={`text-2xl font-bold ${themeClasses.text} flex items-center gap-3`}>
            <div className={`p-2 rounded-lg ${isDark ? 'bg-purple-600/20' : 'bg-indigo-100'}`}>
              <Sparkles className={`h-6 w-6 ${isDark ? 'text-purple-400' : 'text-indigo-600'}`} />
            </div>
            Your Notes ({notes.length})
          </h2>
          {canCreateNote && (
            <button
              onClick={() => setShowCreateForm(true)}
              className={`flex items-center space-x-2 ${themeClasses.button} text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105 transform hover:shadow-2xl`}
            >
              <Plus className="h-5 w-5" />
              <span>Create Note</span>
            </button>
          )}
        </div>

        {/* Create Note Form */}
        {showCreateForm && (
          <div className={`${themeClasses.card} shadow-2xl rounded-2xl p-8 mb-8 border transform transition-all duration-500 hover:shadow-3xl`}>
            <div>
              <div className="mb-6">
                <label className={`block text-sm font-semibold ${themeClasses.text} mb-3`}>
                  Title
                </label>
                <input
                  type="text"
                  value={newNote.title}
                  onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                  placeholder="Enter an amazing title..."
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-4 transition-all duration-300 ${themeClasses.input}`}
                  required
                />
              </div>
              <div className="mb-6">
                <label className={`block text-sm font-semibold ${themeClasses.text} mb-3`}>
                  Content
                </label>
                <textarea
                  value={newNote.content}
                  onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                  placeholder="Share your thoughts..."
                  rows={6}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-4 transition-all duration-300 resize-none ${themeClasses.input}`}
                />
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={createNote}
                  disabled={creating}
                  className={`flex-1 ${themeClasses.button} disabled:opacity-50 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105 transform hover:shadow-xl`}
                >
                  {creating ? 'Creating Magic...' : 'Create Note'}
                </button>
                <button
                  onClick={() => {
                    setShowCreateForm(false);
                    setNewNote({ title: '', content: '' });
                  }}
                  className={`flex-1 ${themeClasses.buttonSecondary} font-semibold py-3 px-6 rounded-xl border transition-all duration-300 hover:scale-105 transform`}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Notes List */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className={`animate-spin rounded-full h-12 w-12 border-4 border-t-transparent ${
              isDark ? 'border-purple-400' : 'border-indigo-600'
            } shadow-lg`}></div>
          </div>
        ) : notes.length === 0 ? (
          <div className={`text-center py-20 ${themeClasses.card} rounded-2xl shadow-xl border`}>
            <div className={`p-4 rounded-full w-fit mx-auto mb-6 ${isDark ? 'bg-purple-600/20' : 'bg-indigo-100'}`}>
              <Sparkles className={`h-12 w-12 ${isDark ? 'text-purple-400' : 'text-indigo-600'}`} />
            </div>
            <p className={`text-xl font-medium ${themeClasses.textMuted}`}>
              No notes yet. Create your first masterpiece!
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {notes.map((note, index) => (
              <div 
                key={note.id} 
                className={`${themeClasses.card} shadow-xl rounded-2xl p-6 border transform transition-all duration-500 hover:scale-105 hover:shadow-2xl group`}
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className={`text-xl font-bold ${themeClasses.text} truncate flex-1 mr-4 group-hover:text-transparent group-hover:bg-clip-text ${
                    isDark 
                      ? 'group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-indigo-400' 
                      : 'group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600'
                  } transition-all duration-300`}>
                    {note.title}
                  </h3>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="p-2 rounded-lg text-red-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300 hover:scale-110 transform"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                {note.content && (
                  <p className={`${themeClasses.textSecondary} text-sm mb-4 line-clamp-4 leading-relaxed`}>
                    {note.content}
                  </p>
                )}
                <div className={`text-xs ${themeClasses.textMuted} space-y-1 pt-4 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                  <p className="flex items-center gap-1">
                    <span className="font-medium">By:</span> {note.author.email}
                  </p>
                  <p className="flex items-center gap-1">
                    <span className="font-medium">Created:</span> {new Date(note.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default NotesApp;