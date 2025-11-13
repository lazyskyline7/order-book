import { useEffect, useState } from 'react';
import { useWebSocket } from './useWebSocket';
import type { OrderBookData, RawOrderBookMessage } from '../types';
import { mergeQuotes, processRawQuotes } from '../utils';

const useOrderBook = () => {
  const { sendMessage, lastMessage, error, isConnected } = useWebSocket<RawOrderBookMessage>(
    'wss://ws.btse.com/ws/oss/futures',
    {
      connectDelay: 100,
    }
  );
  const [orderBookData, setOrderBookData] = useState<OrderBookData | null>(null);

  useEffect(() => {
    if (!isConnected || !lastMessage) return;

    if (lastMessage.data.type === 'snapshot') {
      const asks = processRawQuotes(lastMessage.data.asks, 'ASK', 8);
      const bids = processRawQuotes(lastMessage.data.bids, 'BID', 8);

      setOrderBookData({ asks, bids });
    }
    if (lastMessage.data.type === 'delta') {
      setOrderBookData((prevData) => {
        if (!prevData) return prevData;
        const asks = mergeQuotes(prevData.asks, lastMessage.data.asks, 'ASK', 8);
        const bids = mergeQuotes(prevData.bids, lastMessage.data.bids, 'BID', 8);
        return { asks, bids };
      });
    }
  }, [lastMessage]);

  useEffect(() => {
    if (!isConnected) return;
    sendMessage({
      op: 'subscribe',
      args: ['update:BTCPFC'],
    });
  }, [isConnected, sendMessage]);

  // TODO handle resubscription

  return { orderBookData, error };
};

export default useOrderBook;
