import type { FC } from 'react';
import { formatNumber } from './utils';

type TradeType = 'BUY' | 'SELL';
const QuoteTableRow: FC<{
  price: number;
  size: number;
  total: number;
  className?: string;
  type: TradeType;
}> = ({ price, size, total, className, type }) => {
  return (
    <div
      className={`col-span-3 grid grid-cols-subgrid font-semibold transition-colors hover:bg-[#1E3059] ${className ?? ''}`}
    >
      <div
        className={`justify-self-center p-1 text-center ${type === 'BUY' ? 'text-[#00B15D]' : 'text-[#FF5B5A]'}`}
      >
        {formatNumber(price, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
      </div>
      <div className="justify-self-end p-1 text-right">{formatNumber(size)}</div>
      <div className="justify-self-end p-1 text-right">{formatNumber(total)}</div>
    </div>
  );
};

export default QuoteTableRow;
