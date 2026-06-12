import { useState, useEffect } from 'react';
import API from '../api/axios';

export const useCars = (filters) => {
  const [cars, setCars] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCars, setTotalCars] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    const { budget, fuelTypes, segments, seats, transmission, sort, features, page } = filters;

    const params = new URLSearchParams();
    if (budget) params.append('budget', budget);
    if (fuelTypes && fuelTypes.length > 0) params.append('fuelTypes', fuelTypes.join(','));
    if (segments && segments.length > 0) params.append('segments', segments.join(','));
    if (seats) params.append('seats', seats);
    if (transmission) params.append('transmission', transmission);
    if (sort) params.append('sort', sort);
    if (features && features.length > 0) params.append('features', features.join(','));
    if (page) params.append('page', page);
    params.append('limit', 5); // Enforce 5 cars per page limit

    const fetchCars = async () => {
      try {
        const response = await API.get(`/api/cars/recommend?${params.toString()}`);
        setCars(response.data.cars);
        setTotalPages(response.data.totalPages);
        setTotalCars(response.data.totalCars);
        setError(null);
      } catch (err) {
        console.error('Error fetching recommendations:', err);
        setError('Failed to fetch recommendations');
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(fetchCars, 300);
    return () => clearTimeout(debounce);
  }, [filters]);

  return { cars, totalPages, totalCars, currentPage: filters.page || 1, loading, error };
};
