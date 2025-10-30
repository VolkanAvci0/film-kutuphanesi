import { ACTIONS } from '../lib/constants.js';

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);


const WatchlistPanel = ({ watchlist, dispatch }) => {
  return (
    <div className="bg-brand-surface p-4 rounded-lg shadow-lg sticky top-6 lg:top-[180px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-brand-primary">Gösterim Listesi ({watchlist.length})</h2>
        {watchlist.length > 0 && (
          <button
            onClick={() => dispatch({ type: ACTIONS.CLEAR_WATCHLIST })}
            className="text-sm text-red-400 hover:text-red-600 transition"
          >
            Temizle
          </button>
        )}
      </div>
      {watchlist.length === 0 ? (
        <p className="text-brand-text-secondary">Listeniz boş. Dizi eklemek için "Listeye Ekle" butonuna tıklayın.</p>
      ) : (
        <ul className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
          {watchlist.map(show => (
            <li key={show.id} className="flex items-center justify-between bg-gray-800 p-2 rounded-md">
              <div className="flex items-center space-x-3">
                <img src={show.image?.medium} alt={show.name} className="w-10 h-14 object-cover rounded"/>
                <span className="font-semibold text-sm">{show.name}</span>
              </div>
              <button
                onClick={() => dispatch({ type: ACTIONS.REMOVE_FROM_WATCHLIST, payload: show.id })}
                className="text-red-500 hover:text-red-700 p-1 rounded-full bg-gray-700 hover:bg-gray-600 transition"
                aria-label={`Remove ${show.name} from watchlist`}
              >
                <XIcon />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default WatchlistPanel;
