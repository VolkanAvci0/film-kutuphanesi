
import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getShowDetails, getShowEpisodes } from '../lib/tvmaze.js';
import Spinner from './Spinner.jsx';
import ErrorMessage from './ErrorMessage.jsx';

const StarIcon = ({ filled }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${filled ? 'text-yellow-400' : 'text-gray-500'}`} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

const ShowDetail = () => {
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDetails = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const showData = getShowDetails(id);
      const episodesData = getShowEpisodes(id);
      const [showResult, episodesResult] = await Promise.all([showData, episodesData]);
      setShow(showResult);
      setEpisodes(episodesResult);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} onRetry={fetchDetails} />;
  if (!show) return <p className="text-center">Dizi bilgisi bulunamadı.</p>;

  const summary = show.summary ? show.summary.replace(/<[^>]*>?/gm, '') : 'Özet mevcut değil.';
  const rating = show.rating?.average || 0;

  return (
    <div className="bg-brand-surface p-4 md:p-8 rounded-lg shadow-xl animate-fade-in">
        <Link to="/" className="text-brand-primary hover:underline mb-6 inline-block">&larr; Geri Dön</Link>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
                <img src={show.image?.original} alt={show.name} className="rounded-lg w-full shadow-md" />
            </div>
            <div className="md:col-span-2">
                <h1 className="text-4xl font-bold mb-2">{show.name}</h1>
                <div className="flex items-center mb-4">
                    <div className="flex items-center mr-4">
                       <StarIcon filled={true} />
                        <span className="ml-1 text-xl font-bold">{rating} / 10</span>
                    </div>
                    <span className="text-brand-text-secondary">{show.premiered} | {show.status}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                    {show.genres.map(genre => (
                        <span key={genre} className="bg-gray-700 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">{genre}</span>
                    ))}
                </div>
                <p className="text-brand-text-secondary leading-relaxed">{summary}</p>
            </div>
        </div>

        <div className="mt-12">
            <h2 className="text-3xl font-bold mb-4 border-b-2 border-brand-primary pb-2">Bölümler</h2>
            <div className="max-h-96 overflow-y-auto pr-4">
                <ul className="space-y-4">
                    {episodes.map(ep => (
                        <li key={ep.id} className="bg-gray-800 p-4 rounded-lg flex items-start space-x-4">
                            <span className="text-brand-primary font-bold text-lg">S{String(ep.season).padStart(2, '0')}E{String(ep.number).padStart(2, '0')}</span>
                            <div>
                                <h3 className="font-semibold">{ep.name}</h3>
                                <p className="text-sm text-brand-text-secondary">{ep.airdate}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
  );
};

export default ShowDetail;
