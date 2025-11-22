import React, { useState, useEffect } from 'react';
import { getMovies } from './services/movieService';
import { Movie, ViewMode } from './types';
import { MovieCard } from './components/MovieCard';
import { AdminPanel } from './components/AdminPanel';
import { Button } from './components/Button';
import { Lock, Play, Search, Menu, X, Clapperboard } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Load movies on mount and whenever we switch back to home to see updates
  useEffect(() => {
    if (view === 'home') {
      setMovies(getMovies());
    }
  }, [view]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'wase333') {
      setIsAuthenticated(true);
      setView('admin');
      setShowLoginModal(false);
      setPasswordInput('');
    } else {
      alert('Incorrect password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setView('home');
  };

  const filteredMovies = movies.filter(m => 
    m.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-black/90 backdrop-blur-md sticky top-0 z-50 border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
            <Play fill="#facc15" stroke="none" size={32} />
            <h1 className="text-2xl font-bold tracking-tighter text-white">
              WASE <span className="text-yellow-400">RECORDS</span>
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {view === 'home' && (
               <div className="relative hidden md:block">
                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                 <input 
                    type="text" 
                    placeholder="Search titles..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-zinc-800 text-sm rounded-full pl-10 pr-4 py-1.5 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all w-64 text-white placeholder-gray-400"
                 />
               </div>
            )}
            
            {view === 'home' ? (
              <Button 
                variant="ghost" 
                onClick={() => setShowLoginModal(true)}
                className="text-sm"
              >
                <Lock size={16} /> Admin
              </Button>
            ) : (
              <Button 
                variant="ghost" 
                onClick={() => setView('home')}
                className="text-sm"
              >
                Home View
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow relative">
        {view === 'admin' && isAuthenticated ? (
          <AdminPanel onLogout={handleLogout} />
        ) : (
          <div className="container mx-auto px-4 py-8">
            {/* Hero Section (Simulated) */}
            <div className="mb-12 bg-zinc-900 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 border border-zinc-800">
                <div className="flex-1 space-y-4">
                    <span className="bg-yellow-500 text-black text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">Featured</span>
                    <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">Unlimited Movies, TV Shows, & More.</h1>
                    <p className="text-lg text-gray-400">Watch anywhere. Cancel anytime. Download your favorites to watch offline.</p>
                </div>
                <div className="flex-1 w-full max-w-md">
                   <div className="aspect-video bg-zinc-800 rounded-lg flex items-center justify-center relative overflow-hidden group cursor-pointer">
                      <img src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" alt="Cinema" />
                      <Play size={64} className="text-white relative z-10 drop-shadow-lg" fill="currentColor" />
                   </div>
                </div>
            </div>

            <div className="mb-6 flex items-end justify-between">
               <h2 className="text-2xl font-bold text-white">Trending Now</h2>
               <div className="h-1 bg-zinc-800 flex-1 ml-4 mb-2 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-500 w-32"></div>
               </div>
            </div>

            {/* Movie Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {filteredMovies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
            
            {filteredMovies.length === 0 && (
               <div className="text-center py-20">
                  <p className="text-gray-500 text-lg">No movies found matching "{searchTerm}"</p>
               </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-zinc-800 py-12 mt-12">
        <div className="container mx-auto px-4 text-center text-zinc-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Wase Records. All rights reserved.</p>
          <p className="mt-2">Powered by React & Gemini AI</p>
        </div>
      </footer>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-zinc-900 p-8 rounded-xl w-full max-w-sm border border-zinc-700 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Admin Access</h2>
              <button onClick={() => setShowLoginModal(false)} className="text-gray-400 hover:text-white">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Password</label>
                <input 
                  type="password" 
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full bg-black border border-zinc-700 rounded px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all"
                  placeholder="Enter admin password"
                  autoFocus
                />
              </div>
              <Button type="submit" className="w-full py-3">
                Login
              </Button>
              <p className="text-xs text-center text-zinc-600 mt-4">
                Use the secure credential provided to access the dashboard.
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;