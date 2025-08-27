import { useState, useEffect, useRef } from 'react';

interface WebSocketHook {
  message: string;
  sendMessage: (msg: string) => void;
}

export function useWebSocket(url: string): WebSocketHook {
  const [message, setMessage] = useState('');
  const socket = useRef<WebSocket | null>(null);

  useEffect(() => {
    socket.current = new WebSocket(url);
    socket.current.onmessage = event => setMessage(event.data);
    return () => socket.current?.close();
  }, [url]);

  const sendMessage = (msg: string) => {
    socket.current?.send(msg);
  };

  return { message, sendMessage };
}