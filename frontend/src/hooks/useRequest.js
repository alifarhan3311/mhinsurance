import { useCallback, useEffect, useState } from 'react';

/**
 * Loads data and reloads it when `key` changes. The last data stays while new data loads.
 * `load` receives an AbortSignal.
 */
export function useRequest(load, key) {
  const [state, setState] = useState({ key: null, data: null, error: null });
  const [attempt, setAttempt] = useState(0);
  const requestKey = `${key}#${attempt}`;

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal).then(
      (data) => !controller.signal.aborted && setState({ key: requestKey, data, error: null }),
      (error) =>
        !controller.signal.aborted && setState({ key: requestKey, data: null, error }),
    );
    return () => controller.abort();
    // `requestKey` stands for everything `load` depends on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestKey]);

  const reload = useCallback(() => setAttempt((count) => count + 1), []);
  return { data: state.data, error: state.error, loading: state.key !== requestKey, reload };
}
