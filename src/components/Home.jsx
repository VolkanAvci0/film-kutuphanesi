import React, {useReducer, useEffect, useMemo, useCallback} from 'react';
import {searchShows} from '../lib/tvmaze.js';
import {ACTIONS} from '../lib/constants.js';
import {useDebounce} from '../hooks/useDebounce.js';
import SearchBox from './SearchBox.jsx';
import Filters from './Filters.jsx';
import TVList from './TVList.jsx';
import WatchlistPanel from './WatchlistPanel.jsx';
import Pagination from './Pagination.jsx';
import Spinner from './Spinner.jsx';
import ErrorMessage from './ErrorMessage.jsx';
import EmptyState from './EmptyState.jsx';

const initialState = {
    isLoading: true,
    isError: false,
    error: null,
    shows: [],
    query: 'friends',
    watchlist: JSON.parse(localStorage.getItem('watchlist')) || [],
    filters: {
        genre: 'All',
        language: 'All',
        rating: 0,
    },
    pagination: {
        currentPage: 1,
        itemsPerPage: 6,
    },
};

const reducer = (state, action) => {
    switch (action.type) {
        case ACTIONS.FETCH_INIT:
            return {...state, isLoading: true, isError: false, error: null};
        case ACTIONS.FETCH_SUCCESS:
            return {...state, isLoading: false, shows: action.payload};
        case ACTIONS.FETCH_FAILURE:
            return {...state, isLoading: false, isError: true, error: action.payload};
        case ACTIONS.SET_QUERY:
            return {...state, query: action.payload, pagination: {...state.pagination, currentPage: 1}};
        case ACTIONS.SET_FILTERS:
            return {
                ...state,
                filters: {...state.filters, ...action.payload},
                pagination: {...state.pagination, currentPage: 1}
            };
        case ACTIONS.ADD_TO_WATCHLIST:
            if (state.watchlist.find(s => s.id === action.payload.id)) return state;
            return {...state, watchlist: [...state.watchlist, action.payload]};
        case ACTIONS.REMOVE_FROM_WATCHLIST:
            return {...state, watchlist: state.watchlist.filter(show => show.id !== action.payload)};
        case ACTIONS.CLEAR_WATCHLIST:
            return {...state, watchlist: []};
        case ACTIONS.SET_WATCHLIST:
            return {...state, watchlist: action.payload};
        case ACTIONS.SET_PAGE:
            return {...state, pagination: {...state.pagination, currentPage: action.payload}};
        default:
            return state;
    }
};

const Home = () => {
    const [state, dispatch] = useReducer(reducer, initialState);
    const debouncedQuery = useDebounce(state.query, 500);

    const fetchData = useCallback(async () => {
        dispatch({type: ACTIONS.FETCH_INIT});
        try {
            const results = await searchShows(debouncedQuery);
            const shows = results.map(item => item.show);
            dispatch({type: ACTIONS.FETCH_SUCCESS, payload: shows});
        } catch (error) {
            dispatch({type: ACTIONS.FETCH_FAILURE, payload: error.message});
        }
    }, [debouncedQuery]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    useEffect(() => {
        localStorage.setItem('watchlist', JSON.stringify(state.watchlist));
    }, [state.watchlist]);

    const filteredShows = useMemo(() => {
        return state.shows.filter(show => {
            const {genre, language, rating} = state.filters;
            const showRating = show.rating?.average || 0;
            const showGenres = show.genres || [];
            const showLanguage = show.language || '';

            const genreMatch = genre === 'All' || showGenres.includes(genre);
            const langMatch = language === 'All' || showLanguage === language;
            const ratingMatch = showRating >= rating;

            return genreMatch && langMatch && ratingMatch;
        });
    }, [state.shows, state.filters]);

    const paginatedShows = useMemo(() => {
        const {currentPage, itemsPerPage} = state.pagination;
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return filteredShows.slice(startIndex, endIndex);
    }, [filteredShows, state.pagination]);

    const handleRetry = () => {
        fetchData();
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <div className="lg:col-span-2 xl:col-span-3">
                <div className="bg-brand-surface p-4 rounded-lg shadow-md mb-6 sticky top-[100px] z-40">
                    <SearchBox query={state.query} dispatch={dispatch}/>
                    <Filters filters={state.filters} dispatch={dispatch} shows={state.shows}/>
                </div>

                {state.isLoading ? (
                    <Spinner/>
                ) : state.isError ? (
                    <ErrorMessage message={state.error} onRetry={handleRetry}/>
                ) : filteredShows.length === 0 ? (
                    <EmptyState/>
                ) : (
                    <>
                        <TVList shows={paginatedShows} dispatch={dispatch}/>
                        <Pagination
                            currentPage={state.pagination.currentPage}
                            totalItems={filteredShows.length}
                            itemsPerPage={state.pagination.itemsPerPage}
                            dispatch={dispatch}
                        />
                    </>
                )}
            </div>
            <div className="lg:col-span-1 xl:col-span-1">
                <WatchlistPanel watchlist={state.watchlist} dispatch={dispatch}/>
            </div>
        </div>
    );
};

export default Home;
