import { Link } from 'react-router-dom';
import { ACTIONS } from '../lib/constants.js';

const StarIcon = ({ filled }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${filled ? 'text-yellow-400' : 'text-gray-500'}`} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);


const TVCard = ({ show, dispatch }) => {
  const imageUrl = show.image?.medium || 'https://picsum.photos/210/295';
  const summary = show.summary ? show.summary.replace(/<[^>]*>?/gm, '').substring(0, 100) + '...' : 'Özet bulunamadı.';
  const rating = show.rating?.average || 0;

  const handleAddClick = (e) => {
    e.preventDefault();
    dispatch({ type: ACTIONS.ADD_TO_WATCHLIST, payload: show });
  }

  return (
    <div className="bg-brand-surface rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300 flex flex-col">
        <div className="relative">
            <img src={imageUrl} alt={show.name} className="w-full h-72 object-cover"/>
            <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded-md text-sm font-bold flex items-center">
                <StarIcon filled={true} />
                <span className="ml-1">{rating}</span>
            </div>
        </div>
        <div className="p-4 flex flex-col flex-grow">
            <h3 className="text-xl font-bold mb-2 truncate">{show.name}</h3>
            <div className="flex items-center text-sm text-brand-text-secondary mb-2 space-x-2">
                <span>{show.language}</span>
                <span className="text-gray-500">•</span>
                <span>{show.genres?.join(', ') || 'N/A'}</span>
            </div>
            <p className="text-sm text-brand-text-secondary flex-grow">{summary}</p>
            <div className="mt-4 flex space-x-2">
                <Link to={`/show/${show.id}`} className="flex-1 text-center bg-brand-primary hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-300">
                    Detay
                </Link>
                <button onClick={handleAddClick} className="flex-1 bg-brand-secondary hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition duration-300">
                    Listeye Ekle
                </button>
            </div>
        </div>
    </div>
  );
};

export default TVCard;
