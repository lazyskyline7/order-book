import { useMemo, useContext, type FC } from 'react';
import QuoteTableRow from './QuoteTableRow';

import type { Quote, QuoteType } from './types';
import { MaxTotalContext } from './context';

const QuoteTableRowGroup: FC<{ quotes: Quote[]; type: QuoteType }> = ({
  quotes,
  type,
}) => {
  const { maxTotal, setMaxTotal } = useContext(MaxTotalContext);

  const processedQuotesWithTotals = useMemo<(Quote & { total: number })[]>(() => {
    const processedQuotes: (Quote & { total: number })[] = quotes.map((q) => ({
      ...q,
      total: 0,
    }));
    let runningTotal = 0;
    for (
      let i = type === 'SELL' ? quotes.length - 1 : 0;
      type === 'SELL' ? i >= 0 : i < quotes.length;
      type === 'SELL' ? i-- : i++
    ) {
      if (type === 'SELL') {
        // For SELL quotes, calculate totals from the bottom up
        runningTotal += quotes[quotes.length - 1 - i].size;
      } else {
        // For BUY quotes, calculate totals from the top down
        runningTotal += quotes[i].size;
      }
      processedQuotes[i] = {
        ...processedQuotes[i],
        total: runningTotal,
      };
    }

    if (runningTotal > maxTotal) setMaxTotal(runningTotal);
    

    return processedQuotes;
  }, [quotes, type, maxTotal, setMaxTotal]);

  return processedQuotesWithTotals.map((quote, index) => (
    <QuoteTableRow
      key={index}
      quote={quote}
      type={type}
    />
  ));
};

export default QuoteTableRowGroup;
