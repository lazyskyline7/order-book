import { useEffect, useMemo, useRef, useState } from 'react';
import { useWebSocket } from './hooks/useWebSocket';
import { formatNumber } from './utils';
import type { Direction, RawLastPriceMessage } from './types';
import { ArrowDownIcon, ArrowUpIcon } from './icons';

const PAYLOAD = {
  op: 'subscribe',
  args: ['tradeHistoryApi:BTCPFC'],
} as const;

const directionTextStyles: Record<Direction, string> = {
  UP: 'text-brand-buyPriceText',
  DOWN: 'text-brand-sellPriceText',
  UNCHANGED: 'text-brand-text',
} as const;

const directionBgStyles: Record<Direction, string> = {
  UP: 'bg-brand-flashGreenBg',
  DOWN: 'bg-brand-flashRedBg',
  UNCHANGED: 'bg-brand-flashNeutralBg',
} as const;

const LastPrice = () => {
  const { isConnected, sendMessage, lastMessage } = useWebSocket<RawLastPriceMessage>(
    'wss://ws.btse.com/ws/futures',
    {
      connectDelay: 100,
    }
  );
  const prevPriceRef = useRef<number>(null);
  const [direction, setDirection] = useState<Direction>('UNCHANGED');

  const lastPrice = useMemo(() => lastMessage?.data?.[0].price ?? null, [lastMessage]);

  useEffect(() => {
    if (!isConnected) return;
    sendMessage(PAYLOAD);
  }, [isConnected, sendMessage]);

  useEffect(() => {
    if (lastPrice === null) return;

    const prev = prevPriceRef.current;
    if (prev !== null) {
      if (lastPrice > prev) {
        setDirection('UP');
      } else if (lastPrice < prev) {
        setDirection('DOWN');
      } else {
        setDirection('UNCHANGED');
      }
    }
    // store current price for next comparison
    prevPriceRef.current = lastPrice;
  }, [lastPrice]);

  return (
    <div
      className={`col-span-3 py-2 ${directionBgStyles[direction]} flex items-center justify-center`}
    >
      {lastPrice !== null ? (
        <div
          className={`${directionTextStyles[direction]} flex items-center justify-center gap-0.5`}
        >
          <div className="text-2xl font-semibold">{formatNumber(lastPrice)}</div>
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