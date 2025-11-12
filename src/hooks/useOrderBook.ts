import { useEffect, useMemo } from 'react';
import { useWebSocket } from './useWebSocket';
import type { RawOrderBookMessage } from '../types';

const useOrderBook = () => {
  const { sendMessage, lastMessage, error, isConnected } = useWebSocket<RawOrderBookMessage>(
    'wss://ws.btse.com/ws/oss/futures',
    {
      connectDelay: 100,
    }
  );

  useEffect(() => {
    if (!isConnected) return;
    const payload = {
      op: 'subscribe',
      args: ['update:BTCPFC'],
    } as const;
    sendMessage(payload);
  }, [isConnected, sendMessage]);

  const orderBookMessage = useMemo(() => {
    if (!lastMessage) return null;
    console.log('Order Book Message:', lastMessage);
    return lastMessage;
  }, [lastMessage]);

  return { orderBookMessage, error };
};

export default useOrderBook;
