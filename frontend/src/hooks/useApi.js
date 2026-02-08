import { useState, useEffect, useCallback, useRef } from "react";

export function useApi(fetchFn, dependencies = [], options = {}) {
  const { immediate = true, onSuccess, onError } = options;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  const execute = useCallback(
    async (...args) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      abortControllerRef.current = new AbortController();
      setLoading(true);
      setError(null);

      try {
        const result = await fetchFn(
          ...args,
          abortControllerRef.current.signal,
        );
        setData(result);
        onSuccess?.(result);
        return result;
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message || "An error occured");
        onError?.(err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchFn, onSuccess, onError],
  );

  useEffect(() => {
    if (immediate) {
      execute();
    }

    return () => {
      abortControllerRef.current?.abort();
    };
  }, dependencies);

  return { data, loading, error, execute, setData };
}

export function useMutation(mutationFn, options = {}) {
  const { onSuccess, onError } = options;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const mutate = useCallback(
    async (...args) => {
      setLoading(true);
      setError(null);

      try {
        const result = await mutationFn(...args);
        onSuccess?.(result);
        return result;
      } catch (err) {
        const errorMessage = err.message || "An error occured";
        setError(errorMessage);
        onError?.(err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [mutationFn, onSuccess, onError],
  );
  return { mutate, loading, error };
}
