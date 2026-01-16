import { useNavigate, useSearchParams } from 'react-router-dom';

/**
 * Custom hook for smart back navigation that preserves URL state
 * Falls back to browser history if query params are unavailable
 */
export const useSmartNavigation = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const navigateBack = (defaultPath?: string) => {
    const queryString = searchParams.toString();
    
    if (queryString && defaultPath) {
      // Navigate with preserved query params
      navigate(`${defaultPath}?${queryString}`);
    } else if (defaultPath) {
      // No filters, navigate to default path
      navigate(defaultPath);
    } else {
      // No default path, use browser history
      navigate(-1);
    }
  };

  const navigateTo = (path: string, preserveQuery = false) => {
    if (preserveQuery) {
      const queryString = searchParams.toString();
      const separator = path.includes('?') ? '&' : '?';
      navigate(`${path}${queryString ? separator + queryString : ''}`);
    } else {
      navigate(path);
    }
  };

  const getReturnUrl = (basePath: string) => {
    const queryString = searchParams.toString();
    return queryString ? `${basePath}?${queryString}` : basePath;
  };

  return {
    navigateBack,
    navigateTo,
    getReturnUrl,
    queryString: searchParams.toString(),
  };
};
