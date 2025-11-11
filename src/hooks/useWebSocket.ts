import { useEffect, useState, useCallback, useRef } from 'react';

interface UseWebSocketOptions {
  reconnectDelay?: number;
  retry?: number;
  connectDelay?: number;
}

interface UseWebSocketReturn {
  isConnected: boolean;
  error: string | null;
  lastMessage: unknown;
  sendMessage: (data: unknown) => void;
}

export const useWebSocket = (
  url: string,
  { reconnectDelay = 3000, retry = 5, connectDelay = 100 }: UseWebSocketOptions
): UseWebSocketReturn => {
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastMessage, setLastMessage] = useState<unknown>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const reconnectAttempts = useRef(0);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const connectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const connect = useCallback(() => {
    if (wsRef.current) return;

    try {
      const ws = new WebSocket(url);

      ws.onopen = () => {
        console.log(`WebSocket connected to ${url}`);
        setIsConnected(true);
        setError(null);
        reconnectAttempts.current = 0;
      };

      ws.onmessage = (event) => {
        let parsed: unknown = event.data;

        if (typeof event.data === 'string') {
          try {
            parsed = JSON.parse(event.data);
          } catch {
            parsed = event.data;
          }
        }

        setLastMessage(parsed);
      };

      ws.onerror = (event) => {
        console.error('WebSocket error event:', event);
        setError('WebSocket connection failed (check network, CORS, or endpoint)');
      };

      ws.onclose = () => {
        console.log(`WebSocket disconnected from ${url}`);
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
