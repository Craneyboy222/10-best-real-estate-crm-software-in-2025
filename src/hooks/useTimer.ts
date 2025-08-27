import { useState, useEffect, useCallback } from 'react';

interface TimerHook {
  time: number;
  start: () => void;
  stop: () => void;
  reset: () => void;
}

export function useTimer(initialTime: number = 0): TimerHook {
  const [time, setTime] = useState(initialTime);
  const [active, setActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (active) {
      interval = setInterval(() => {
        setTime(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [active]);

  const start = useCallback(() => setActive(true), []);
  const stop = useCallback(() => setActive(false), []);
  const reset = useCallback(() => {
    setTime(initialTime);
    setActive(false);
  }, [initialTime]);

  return { time, start, stop, reset };
}