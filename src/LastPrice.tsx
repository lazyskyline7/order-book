import { useEffect, useMemo, useRef, useState } from 'react';
import { useWebSocket } from './hooks/useWebSocket';
import { formatNumber } from './utils';
import type { Direction } from './types';
import { ArrowDownIcon, ArrowUpIcon } from './icons';

interface TradeData {
  data?: Array<{ price: number }>;
}

const PAYLOAD = {
  op: 'subscribe',
  args: ['tradeHistoryApi:BTCPFC'],
} as const;

const LastPrice = () => {
  const { isConnected, sendMessage, lastMessage } = useWebSocket('wss://ws.btse.com/ws/futures', {
    reconnectDelay: 3000,
  });

  const [direction, setDirection] = useState<Direction>('UP');
  const prevPriceRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isConnected) return;
    sendMessage(PAYLOAD);
  }, [isConnected, sendMessage]);

  const price = useMemo(() => {
    const data = lastMessage as TradeData | null;
    const value = data?.data?.[0]?.price;
    return value !== undefined ? value : null;
  }, [lastMessage]);

  useEffect(() => {
    if (price === null) return;

    const prev = prevPriceRef.current;
    if (prev !== null) {
      if (price > prev) {
        setDirection('UP');
      } else if (price < prev) {
        setDirection('DOWN');
      }
    }
    // store current price for next comparison
    prevPriceRef.current = price;
  }, [price]);

  return (
    <div
      className={`col-span-3 py-2 ${direction === 'UP' ? 'bg-brand-flashGreenBg' : 'bg-brand-flashRedBg'} flex items-center justify-center`}
    >
      {price !== null ? (
        <div
          className={`${direction === 'UP' ? 'text-brand-buyPriceText' : 'text-brand-sellPriceText'} flex items-center justify-center gap-0.5`}
        >
          <div className="text-2xl font-semibold">{formatNumber(price)}</div>
          <div>
            {direction === 'UP' && <ArrowUpIcon />}
            {direction === 'DOWN' && <ArrowDownIcon />}
          </div>
        </div>
      ) : (
        <div className="text-sm text-gray-500">Connecting…</div>
      )}
    </div>
  );
};

export default LastPrice;
