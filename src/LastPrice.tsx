import { useEffect, useMemo } from 'react';
import { useWebSocket } from './hooks/useWebSocket';
import { formatNumber } from './utils';

interface TradeData {
  data?: Array<{ price: number }>;
}

const PAYLOAD = {
  op: 'subscribe',
  args: ['tradeHistoryApi:BTCPFC'],
} as const;

const LastPrice = () => {
  const { isConnected, sendMessage, lastMessage } = useWebSocket(
    'wss://ws.btse.com/ws/futures',
    {
      reconnectDelay: 3000,
    }
  );

  useEffect(() => {
    if (!isConnected) return;
    sendMessage(PAYLOAD);
  }, [isConnected, sendMessage]);

  const price = useMemo(() => {
    const data = lastMessage as TradeData | null;
    const value = data?.data?.[0]?.price;
    return value !== undefined ? value : null;
  }, [lastMessage]);

  return (
    <div className="py-2 text-center">
      {price !== null ? (
        <div className="text-2xl font-semibold text-white">{formatNumber(price)}</div>
      ) : (
        <div className="text-sm text-gray-500">Loading…</div>
      )}
    </div>
  );
};

export default LastPrice;
