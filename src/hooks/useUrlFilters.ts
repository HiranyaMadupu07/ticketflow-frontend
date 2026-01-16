import { useSearchParams } from 'react-router-dom';

export interface FilterParams {
  search?: string;
  status?: string;
  priority?: string;
  page?: string;
  sort?: string;
}

/**
 * Custom hook for managing filter state via URL parameters
 * Ensures filters persist across navigation and page refresh
 */
export const useUrlFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const getFilter = (key: string, defaultValue = '') => {
    return searchParams.get(key) || defaultValue;
  };

  const setFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value && value !== 'all') {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const setMultipleFilters = (filters: Record<string, string>) => {
    const newParams = new URLSearchParams(searchParams);
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== 'all') {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    });
    setSearchParams(newParams);
  };

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const getQueryString = () => {
    return searchParams.toString();
  };

  return {
    searchParams,
    getFilter,
    setFilter,
    setMultipleFilters,
    clearAllFilters,
    getQueryString,
  };
};
