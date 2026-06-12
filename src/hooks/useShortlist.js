import { useState, useEffect } from 'react';
import API from '../api/axios';
import { useAuthStore } from '../store/authStore';

export const useShortlist = () => {
  const [shortlistedCars, setShortlistedCars] = useState([]);
  const token = useAuthStore((state) => state.token);

  const fetchShortlist = async () => {
    if (!token) return;
    try {
      const response = await API.get('/api/shortlist');
      setShortlistedCars(response.data);
    } catch (err) {
      console.error('Error fetching shortlist:', err);
    }
  };

  useEffect(() => {
    fetchShortlist();
  }, [token]);

  const addToShortlist = async (carId) => {
    try {
      const response = await API.post('/api/shortlist', { carId });
      setShortlistedCars(response.data);
    } catch (err) {
      console.error('Error adding to shortlist:', err);
    }
  };

  const removeFromShortlist = async (carId) => {
    try {
      const response = await API.delete(`/api/shortlist/${carId}`);
      setShortlistedCars(response.data);
    } catch (err) {
      console.error('Error removing from shortlist:', err);
    }
  };

  const isShortlisted = (carId) => {
    return shortlistedCars.some((car) => car._id === carId);
  };

  return {
    shortlistedCars,
    addToShortlist,
    removeFromShortlist,
    isShortlisted
  };
};
