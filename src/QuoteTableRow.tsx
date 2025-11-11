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
      className={`hover:bg-brand-quoteRowHoverBg col-span-3 grid grid-cols-subgrid font-semibold transition-colors ${className ?? ''}`}
    >
      <div
        className={`justify-self-center p-1 text-center ${type === 'BUY' ? 'text-brand-buyPriceText' : 'text-brand-sellPriceText'}`}
      >
        {formatNumber(quote.price, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
      </div>
      <div className="justify-self-end p-1 text-right">{formatNumber(quote.size)}</div>
      <div className="relative z-[2] justify-self-end p-1 text-right">
        {formatNumber(quote.total)}
        <div
          className={`absolute inset-y-1/2 right-1 z-[1] h-5 -translate-y-1/2 ${type === 'BUY' ? 'bg-brand-buyAccumBar' : 'bg-brand-sellAccumBar'}`}
          style={{ width: barWidth }}
        />
      </div>
    </div>
  );
};

export default memo(QuoteTableRow);
