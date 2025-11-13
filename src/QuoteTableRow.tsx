import { type FC, memo, useContext, useEffect, useRef, useState } from 'react';
import { formatNumber } from './utils';
import type { Direction, Quote, QuoteType } from './types';
import { TotalSumContext } from './context';

const getBarColorClass = (type: QuoteType, isSizeChanged: Direction): string => {
  if (isSizeChanged === 'DOWN') {
    return 'bg-brand-flashRedBg';
  } else if (isSizeChanged === 'UP') {
    return 'bg-brand-flashGreenBg';
  } else {
    return type === 'ASK' ? 'bg-brand-sellAccumBar' : 'bg-brand-buyAccumBar';
  }
};

const QuoteTableRow: FC<{
  quote: Quote;
  type: QuoteType;
}> = ({ quote, type }) => {
  // transient flash state when this row receives an update
  const [isRowUpdated, setIsRowUpdated] = useState(false);
  const [isSizeChanged, setIsSizeChanged] = useState<Direction>('UNCHANGED');
  const prevRef = useRef<Quote | null>(null);
  const rowTimeoutRef = useRef<number | null>(null);
  const sizeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const prev = prevRef.current;

    if (prev === null) {
      // New row (new price) - flash it
      // Price is used as key, so price changes = new component instance
      setIsRowUpdated(true);
      if (rowTimeoutRef.current) clearTimeout(rowTimeoutRef.current);
      rowTimeoutRef.current = setTimeout(() => {
        setIsRowUpdated(false);
        rowTimeoutRef.current = null;
      }, 100);
    } else {
      // Existing row - check size change only
      if (prev.size !== quote.size) {
        setIsSizeChanged(prev.size < quote.size ? 'UP' : 'DOWN');
        if (sizeTimeoutRef.current) clearTimeout(sizeTimeoutRef.current);
        sizeTimeoutRef.current = setTimeout(() => {
          setIsSizeChanged('UNCHANGED');
          sizeTimeoutRef.current = null;
        }, 100);
      }
    }

    prevRef.current = quote;

    return () => {
      if (rowTimeoutRef.current) {
        clearTimeout(rowTimeoutRef.current);
        rowTimeoutRef.current = null;
      }
      if (sizeTimeoutRef.current) {
        clearTimeout(sizeTimeoutRef.current);
        sizeTimeoutRef.current = null;
      }
    };
  }, [quote.price, quote.size]);

  return (
    <div
      className={`col-span-3 grid grid-cols-subgrid font-semibold transition-colors hover:bg-brand-quoteRowHoverBg ${isRowUpdated ? (type === 'ASK' ? 'bg-brand-flashRedBg' : 'bg-brand-flashGreenBg') : ''}`}
    >
      <div
        className={`p-1 text-center tabular-nums ${type === 'ASK' ? 'text-brand-sellPriceText' : 'text-brand-buyPriceText'}`}
      >
        {formatNumber(Number.parseFloat(quote.price), {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })}
      </div>
      <div className="p-1 text-right tabular-nums">{formatNumber(quote.size)}</div>
      <TotalData total={quote.total} type={type} isSizeChanged={isSizeChanged} />
    </div>
  );
};

const TotalData: FC<{ total: number; type: QuoteType; isSizeChanged: Direction }> = ({
  total,
  type,
  isSizeChanged,
}) => {
  const totalSum = useContext(TotalSumContext);
  const barWidth = `${(total / totalSum) * 100}%`;

  return (
    <div className="relative z-[2] p-1 text-right tabular-nums">
      {formatNumber(total)}
      <div
        className={`absolute inset-y-1/2 right-1 z-[1] h-5 -translate-y-1/2 transition-colors ${getBarColorClass(
          type,
          isSizeChanged
        )}`}
        style={{ width: barWidth }}
      />
    </div>
  );
};

export default memo(QuoteTableRow);
