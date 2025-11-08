import { Star, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group border border-slate-700 hover:border-blue-500"
    >
      <div className="relative overflow-hidden">
        <img
          src={movie.poster_url}
          alt={movie.title}
          className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          <span className="text-white font-semibold text-sm">{movie.rating}</span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-white mb-2 line-clamp-1 group-hover:text-blue-400 transition">
          {movie.title}
        </h3>

        <div className="flex items-center gap-2 text-slate-400 text-sm mb-3">
          <Calendar className="w-4 h-4" />
          <span>{new Date(movie.release_date).getFullYear()}</span>
          <span>•</span>
          <span className="bg-blue-600/20 text-blue-400 px-2 py-1 rounded-md text-xs font-medium">
            {movie.genre}
          </span>
        </div>

        <p className="text-slate-400 text-sm line-clamp-2">{movie.description}</p>
      </div>
    </div>
  );
}
