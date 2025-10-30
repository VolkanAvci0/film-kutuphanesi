import axios from 'axios';

const BASE_URL = 'https://api.tvmaze.com';

const api = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
});

export const searchShows = async (query) => {
    if (!query) return [];
    try {
        const response = await api.get(`/search/shows`, {
            params: { q: query },
        });
        return response.data;
    } catch (error) {
        console.error('Dizi arama hatası:', error);
        throw new Error(error.response?.data?.message || 'Arama işlemi başarısız oldu.');
    }
};

export const getShowDetails = async (id) => {
    try {
        const response = await api.get(`/shows/${id}`);
        return response.data;
    } catch (error) {
        console.error('Detay alma hatası:', error);
        throw new Error(error.response?.data?.message || 'Detay alınamadı.');
    }
};

export const getShowEpisodes = async (id) => {
    try {
        const response = await api.get(`/shows/${id}/episodes`);
        return response.data;
    } catch (error) {
        console.error('Bölüm alma hatası:', error);
        throw new Error(error.response?.data?.message || 'Bölümler alınamadı.');
    }
};
