import { useState, useCallback } from 'react';

interface NotificationOptions {
  body?: string;
  icon?: string;
  dir?: NotificationDirection;
}

export function useNotification() {
  const [permission, setPermission] = useState(Notification.permission);

  const requestPermission = useCallback(() => {
    if (permission === 'default') {
      Notification.requestPermission().then(setPermission);
    }
  }, [permission]);

  const notify = useCallback((title: string, options?: NotificationOptions) => {
    if (permission === 'granted') {
      new Notification(title, options);
    }
  }, [permission]);

  return { requestPermission, notify, permission };
}