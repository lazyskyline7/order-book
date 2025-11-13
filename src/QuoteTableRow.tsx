import { type FC, useContext } from 'react';
import { formatNumber } from './utils';
import type { Quote, QuoteType } from './types';
import { TotalSumContext } from './context';

const QuoteTableRow: FC<{
  quote: Quote;
  className?: string;
  type: QuoteType;
}> = ({ quote, className, type }) => {
  const totalSum = useContext(TotalSumContext);
  const barWidth = `${(quote.total / totalSum) * 100}%`;

  return (
    <div
      className={`col-span-3 grid grid-cols-subgrid font-semibold transition-colors hover:bg-brand-quoteRowHoverBg ${className ?? ''}`}
    >
      <div
        className={`p-1 text-center ${type === 'BID' ? 'text-brand-buyPriceText' : 'text-brand-sellPriceText'}`}
      >
        {formatNumber(Number.parseFloat(quote.price), {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })}
      </div>
      <div className="p-1 text-right">{formatNumber(quote.size)}</div>
      <div className="relative z-[2] p-1 text-right">
        {formatNumber(quote.total)}
        <div
          className={`absolute inset-y-1/2 right-1 z-[1] h-5 -translate-y-1/2 ${type === 'BID' ? 'bg-brand-buyAccumBar' : 'bg-brand-sellAccumBar'}`}
          style={{ width: barWidth }}
        />
      </div>
    </div>
  );
};

export default QuoteTableRow;
