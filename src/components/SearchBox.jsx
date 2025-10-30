import { ACTIONS } from '../lib/constants.js';

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);


const SearchBox = ({ query, dispatch }) => {
  return (
    <div className="relative mb-4">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-brand-text-secondary">
            <SearchIcon />
        </div>
        <input
            type="text"
            value={query}
            onChange={(e) => dispatch({ type: ACTIONS.SET_QUERY, payload: e.target.value })}
            placeholder="Dizi ara (örn: The Office)"
            className="w-full bg-gray-800 border border-gray-600 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
        />
    </div>
  );
};

export default SearchBox;
