import { useEffect, useState, useCallback, useRef } from 'react';

interface UseWebSocketOptions {
  reconnectDelay?: number;
  retry?: number;
  connectDelay?: number;
}

interface SubscribeEvent {
  event: 'subscribe';
  channel: string[];
}
const isSubscribeEvent = (data: any): data is SubscribeEvent => {
  return data && data.event === 'subscribe' && Array.isArray(data.channel);
};
interface UnsubscribeEvent {
  event: 'unsubscribe';
  channel: string[];
}
const isUnsubscribeEvent = (data: any): data is UnsubscribeEvent => {
  return data && data.event === 'unsubscribe' && Array.isArray(data.channel);
};

interface UseWebSocketReturn<T> {
  isConnected: boolean;
  error: string | null;
  lastMessage: T | null;
  sendMessage: (data: unknown) => void;
}

export const useWebSocket = <T>(
  url: string,
  { reconnectDelay = 3000, retry = 5, connectDelay = 0 }: UseWebSocketOptions = {
    reconnectDelay: 3000,
    retry: 5,
    connectDelay: 0,
  }
): UseWebSocketReturn<T> => {
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastMessage, setLastMessage] = useState<T | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const wsRef = useRef<WebSocket | null>(null);
  const reconnectAttempts = useRef(0);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const connectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const connect = useCallback(() => {
    if (wsRef.current) return;

    try {
      const ws = new WebSocket(url);

      ws.onopen = () => {
        setIsConnected(true);
        setError(null);
        reconnectAttempts.current = 0;
      };

      ws.onmessage = (event) => {
        const data: unknown = event.data;

        if (typeof data === 'string') {
          try {
            const parsed = JSON.parse(data);
            if (isSubscribeEvent(parsed)) {
              setIsSubscribed(true);
            } else if (isUnsubscribeEvent(parsed)) {
              setIsSubscribed(false);
            } else {
              setLastMessage(parsed as T);
            }
          } catch {
            setError('Failed to parse WebSocket message as JSON');
          }
        }
      };

      ws.onerror = (event) => {
        console.error(`[webSocket error event] ${event}`);
        setError(`[webSocket error event] ${event}`);
      };

      ws.onclose = () => {
        setIsConnected(false);
        wsRef.current = null;

        if (retry && reconnectAttempts.current < retry) {
          reconnectAttempts.current += 1;
          reconnectTimeoutRef.current = setTimeout(() => {
            connect();
          }, reconnectDelay);
        }
      };

      wsRef.current = ws;
    } catch (err) {
      const errorMsg = `[create WebSocket error] ${err instanceof Error ? err.message : String(err)}`;
      console.error(errorMsg);
      setError(errorMsg);
    }
  }, [url, retry, reconnectDelay]);

  const sendMessage = useCallback((data: unknown) => {
    const socket = wsRef.current;

    if (!socket || socket.readyState !== WebSocket.OPEN) {
      const errorMsg = '[send message error] WebSocket is not connected';
      console.warn(errorMsg);
      setError(errorMsg);
      return;
    }

    try {
      const message = typeof data === 'string' ? data : JSON.stringify(data);
      socket.send(message);
    } catch (err) {
      const errorMsg = `[send message error] ${err instanceof Error ? err.message : String(err)}`;
      console.error(errorMsg);
      setError(errorMsg);
    }
  }, []);

  useEffect(() => {
    if (connectDelay > 0) {
      connectTimeoutRef.current = setTimeout(() => {
        connect();
      }, connectDelay);
    } else {
      connect();
    }

    return () => {
      if (connectTimeoutRef.current) {
        clearTimeout(connectTimeoutRef.current);
        connectTimeoutRef.current = null;
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }

      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.close();
      }

      wsRef.current = null;
    };
  }, [connect, connectDelay]);

  return {
    isConnected,
    error,
    lastMessage,
    sendMessage,
  };
};
