import { type FC, memo, useContext } from 'react';
import { formatNumber } from './utils';
import type { Quote, QuoteType } from './types';
import { MaxTotalContext } from './context';

const QuoteTableRow: FC<{
  quote: Quote & { total: number };
  className?: string;
  type: QuoteType;
}> = ({ quote, className, type }) => {
  const { maxTotal } = useContext(MaxTotalContext);
  const barWidth = `${(quote.total / maxTotal) * 100}%`;
  return (
    <div
      className={`col-span-3 grid grid-cols-subgrid font-semibold transition-colors hover:bg-[#1E3059] ${className ?? ''}`}
    >
      <div
        className={`justify-self-center p-1 text-center ${type === 'BUY' ? 'text-[#00B15D]' : 'text-[#FF5B5A]'}`}
      >
        {formatNumber(quote.price, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
      </div>
      <div className="justify-self-end p-1 text-right">{formatNumber(quote.size)}</div>
      <div className="relative justify-self-end p-1 text-right z-[2]">
        {formatNumber(quote.total)}
        <div
          className={`absolute inset-y-1/2 right-1 z-[1] h-5 -translate-y-1/2 ${type === 'BUY' ? 'bg-[#10BA68]/[0.12]' : 'bg-[#FF5B5A]/[0.12]'}`}
          style={{ width: barWidth }}
        />
      </div>
    </div>
  );
};

export default memo(QuoteTableRow);
