import { useMemo } from 'react';
import { ACTIONS } from '../lib/constants.js';

const FilterSelect = ({ label, value, options, onChange }) => (
    <div className="flex-1 min-w-[120px]">
        <label className="block text-sm font-medium text-brand-text-secondary mb-1">{label}</label>
        <select
            value={value}
            onChange={onChange}
            className="w-full bg-gray-800 border border-gray-600 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
        >
            {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
    </div>
);

const Filters = ({ filters, dispatch, shows }) => {
    const { genre, language, rating } = filters;

    const uniqueGenres = useMemo(() => {
        const genres = new Set(shows.flatMap(s => s.genres || []));
        return ['All', ...Array.from(genres).sort()];
    }, [shows]);
    
    const uniqueLanguages = useMemo(() => {
        const languages = new Set(shows.map(s => s.language).filter(Boolean));
        return ['All', ...Array.from(languages).sort()];
    }, [shows]);

    const handleFilterChange = (key, value) => {
        dispatch({ type: ACTIONS.SET_FILTERS, payload: { [key]: value } });
    };

    return (
        <div className="flex flex-col sm:flex-row gap-4">
            <FilterSelect 
                label="Tür"
                value={genre}
                options={uniqueGenres}
                onChange={(e) => handleFilterChange('genre', e.target.value)}
            />
            <FilterSelect 
                label="Dil"
                value={language}
                options={uniqueLanguages}
                onChange={(e) => handleFilterChange('language', e.target.value)}
            />
            <div className="flex-1 min-w-[120px]">
                <label htmlFor="rating" className="block text-sm font-medium text-brand-text-secondary mb-1">Min Puan: {rating}</label>
                <input
                    id="rating"
                    type="range"
                    min="0"
                    max="10"
                    step="0.1"
                    value={rating}
                    onChange={(e) => handleFilterChange('rating', parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                />
            </div>
        </div>
    );
};

export default Filters;
