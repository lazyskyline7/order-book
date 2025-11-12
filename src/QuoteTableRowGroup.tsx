import { useMemo, useContext, useEffect, type FC } from 'react';
import QuoteTableRow from './QuoteTableRow';

import type { Quote, QuoteSide } from './types';
import { MaxTotalContext } from './context';

const QuoteTableRowGroup: FC<{ quotes: Quote[]; side: QuoteSide }> = ({ quotes, side }) => {
  const { maxTotal, setMaxTotal } = useContext(MaxTotalContext);

  const { processedQuotesWithTotals, runningTotal } = useMemo(() => {
    const processedQuotes: (Quote & { total: number })[] = quotes.map((q) => ({
      ...q,
      total: 0,
    }));
    let running = 0;
    for (
      let i = side === 'BUY' ? 0 : quotes.length - 1;
      side === 'BUY' ? i < quotes.length : i >= 0;
      side === 'BUY' ? i++ : i--
    ) {
      running += quotes[i].size;

      processedQuotes[i] = {
        ...processedQuotes[i],
        total: running,
      };
    }

    return { processedQuotesWithTotals: processedQuotes, runningTotal: running };
  }, [quotes, side]);

  useEffect(() => {
    if (runningTotal > maxTotal) {
      setMaxTotal(runningTotal);
    }
  }, [runningTotal, maxTotal, setMaxTotal]);

  return processedQuotesWithTotals.map((quote, index) => (
    <QuoteTableRow key={index} quote={quote} side={side} />
  ));
};

export default QuoteTableRowGroup;
