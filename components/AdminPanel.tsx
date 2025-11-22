import React, { useState, useEffect } from 'react';
import { Movie } from '../types';
import { MovieCard } from './MovieCard';
import { Button } from './Button';
import { saveMovie, deleteMovieById, getMovies } from '../services/movieService';
import { generateMovieInfo } from '../services/geminiService';
import { Sparkles, Plus, X, LogOut } from 'lucide-react';

interface AdminPanelProps {
  onLogout: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onLogout }) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  
  const emptyMovie: Movie = {
    id: '',
    title: '',
    posterUrl: '',
    downloadUrl: '',
    description: '',
    year: new Date().getFullYear().toString(),
    rating: ''
  };

  const [formData, setFormData] = useState<Movie>(emptyMovie);

  useEffect(() => {
    setMovies(getMovies());
  }, []);

  const handleEdit = (movie: Movie) => {
    setFormData(movie);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      const updated = deleteMovieById(id);
      setMovies(updated);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const movieToSave = {
      ...formData,
      id: formData.id || crypto.randomUUID()
    };
    const updated = saveMovie(movieToSave);
    setMovies(updated);
    resetForm();
  };

  const resetForm = () => {
    setFormData(emptyMovie);
    setIsEditing(false);
  };

  const handleAiGenerate = async () => {
    if (!formData.title) {
      alert("Please enter a movie title first.");
      return;
    }
    
    setAiLoading(true);
    try {
      const info = await generateMovieInfo(formData.title);
      setFormData(prev => ({
        ...prev,
        description: info.description,
        year: info.year,
        rating: info.rating
      }));
    } catch (error) {
      alert("Failed to generate info. Check your API connection.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-red-500">Admin Dashboard</h2>
          <p className="text-gray-400">Manage your library content</p>
        </div>
        <Button variant="ghost" onClick={onLogout}>
          <LogOut size={18} /> Logout
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Editor Column */}
        <div className="lg:col-span-1">
          <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 sticky top-8">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              {formData.id ? 'Edit Movie' : 'Add New Movie'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1 uppercase font-bold">Title</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                    className="flex-1 bg-black border border-zinc-700 rounded px-3 py-2 focus:outline-none focus:border-red-600 text-white"
                    placeholder="e.g. The Matrix"
                    required
                  />
                  <button
                    type="button"
                    onClick={handleAiGenerate}
                    disabled={aiLoading || !formData.title}
                    className="bg-purple-700 hover:bg-purple-600 disabled:opacity-50 text-white p-2 rounded flex items-center justify-center transition-colors"
                    title="Auto-fill details with AI"
                  >
                    {aiLoading ? <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" /> : <Sparkles size={18} />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1 uppercase font-bold">Year</label>
                  <input
                    type="text"
                    value={formData.year}
                    onChange={e => setFormData({...formData, year: e.target.value})}
                    className="w-full bg-black border border-zinc-700 rounded px-3 py-2 focus:outline-none focus:border-red-600 text-white"
                    placeholder="2024"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1 uppercase font-bold">Rating</label>
                  <input
                    type="text"
                    value={formData.rating}
                    onChange={e => setFormData({...formData, rating: e.target.value})}
                    className="w-full bg-black border border-zinc-700 rounded px-3 py-2 focus:outline-none focus:border-red-600 text-white"
                    placeholder="8.5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1 uppercase font-bold">Poster URL</label>
                <input
                  type="url"
                  value={formData.posterUrl}
                  onChange={e => setFormData({...formData, posterUrl: e.target.value})}
                  className="w-full bg-black border border-zinc-700 rounded px-3 py-2 focus:outline-none focus:border-red-600 text-white"
                  placeholder="https://..."
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1 uppercase font-bold">Download URL</label>
                <input
                  type="url"
                  value={formData.downloadUrl}
                  onChange={e => setFormData({...formData, downloadUrl: e.target.value})}
                  className="w-full bg-black border border-zinc-700 rounded px-3 py-2 focus:outline-none focus:border-red-600 text-white"
                  placeholder="https://..."
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1 uppercase font-bold">Description</label>
                <textarea
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-black border border-zinc-700 rounded px-3 py-2 focus:outline-none focus:border-red-600 text-white h-24 resize-none"
                  placeholder="Movie synopsis..."
                />
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="submit" className="flex-1">
                  {formData.id ? 'Update Movie' : 'Add Movie'}
                </Button>
                {formData.id && (
                  <Button type="button" variant="secondary" onClick={resetForm}>
                    Cancel
                  </Button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* List Column */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {movies.map(movie => (
              <MovieCard 
                key={movie.id} 
                movie={movie} 
                isAdmin={true}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
            {movies.length === 0 && (
              <div className="col-span-full text-center py-20 text-gray-500">
                <p className="text-xl">No movies found.</p>
                <p>Use the form to add your first movie.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
