import { useState, useEffect, useCallback } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

interface ApiState<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

export const useApi = <T>(url: string, options?: AxiosRequestConfig) => {
  const [state, setState] = useState<ApiState<T>>({ data: null, error: null, loading: false });

  const fetchApi = useCallback(async () => {
    setState({ data: null, error: null, loading: true });
    try {
      const response = await axios(url, options);
      setState({ data: response.data, error: null, loading: false });
    } catch (error) {
      setState({ data: null, error: error.message, loading: false });
    }
  }, [url, options]);

  useEffect(() => {
    fetchApi();
  }, [fetchApi]);

  return { ...state, refetch: fetchApi };
};