import { useEffect, useRef, useState } from 'react';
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
  const lastSeqNumRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isConnected || !lastMessage) return;

    const { seqNum, prevSeqNum, type } = lastMessage.data;

    // Check sequence continuity for delta updates
    if (type === 'delta' && lastSeqNumRef.current !== null) {
      if (prevSeqNum !== lastSeqNumRef.current) {
        console.warn('Sequence mismatch, re-subscribing...');
        // Unsubscribe and re-subscribe
        sendMessage({
          op: 'unsubscribe',
          args: ['update:BTCPFC'],
        });
        sendMessage({
          op: 'subscribe',
          args: ['update:BTCPFC'],
        });
        setOrderBookData(null);
        lastSeqNumRef.current = null;
        return;
      }
    }

    if (type === 'snapshot') {
      const asks = processRawQuotes(lastMessage.data.asks, 'ASK', 8);
      const bids = processRawQuotes(lastMessage.data.bids, 'BID', 8);
      setOrderBookData({ asks, bids });
      lastSeqNumRef.current = seqNum;
    } else if (type === 'delta') {
      setOrderBookData((prevData) => {
        if (!prevData) return prevData;
        const asks = mergeQuotes(prevData.asks, lastMessage.data.asks, 'ASK', 8);
        const bids = mergeQuotes(prevData.bids, lastMessage.data.bids, 'BID', 8);
        return { asks, bids };
      });
      lastSeqNumRef.current = seqNum;
    }
  }, [lastMessage, sendMessage]);

  useEffect(() => {
    if (!isConnected) return;
    sendMessage({
      op: 'subscribe',
      args: ['update:BTCPFC'],
    });
  }, [isConnected, sendMessage]);

  return { orderBookData, error };
};

export default useOrderBook;
