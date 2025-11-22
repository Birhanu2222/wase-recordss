import React from 'react';
import { Movie } from '../types';
import { Download, Play, Star } from 'lucide-react';

interface MovieCardProps {
  movie: Movie;
  isAdmin?: boolean;
  onEdit?: (movie: Movie) => void;
  onDelete?: (id: string) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, isAdmin, onEdit, onDelete }) => {
  return (
    <div className="group relative bg-zinc-900 rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-red-900/20 border border-zinc-800 hover:border-zinc-700">
      <div className="aspect-[2/3] relative overflow-hidden">
        <img 
          src={movie.posterUrl || 'https://picsum.photos/400/600'} 
          alt={movie.title} 
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://picsum.photos/400/600?blur=2';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
            <a 
              href={movie.downloadUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-white text-black py-2 px-4 rounded font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
            >
              <Download size={18} /> Download
            </a>
        </div>
        <div className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded text-xs font-bold text-yellow-400 flex items-center gap-1 backdrop-blur-sm">
          <Star size={12} fill="currentColor" /> {movie.rating}
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="font-bold text-lg leading-tight text-white truncate">{movie.title}</h3>
          <span className="text-xs text-gray-400 border border-gray-700 px-1 rounded">{movie.year}</span>
        </div>
        <p className="text-gray-400 text-sm line-clamp-2 mb-4 h-10">{movie.description}</p>
        
        {isAdmin && (
          <div className="flex gap-2 mt-2 pt-3 border-t border-zinc-800">
            <button 
              onClick={() => onEdit?.(movie)}
              className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white text-xs py-2 rounded transition-colors"
            >
              Edit
            </button>
            <button 
              onClick={() => onDelete?.(movie.id)}
              className="flex-1 bg-red-900/30 hover:bg-red-900/60 text-red-200 text-xs py-2 rounded transition-colors"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
