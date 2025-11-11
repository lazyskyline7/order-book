import { useMemo, useContext, useEffect, type FC } from 'react';
import QuoteTableRow from './QuoteTableRow';

import type { Quote, QuoteType } from './types';
import { MaxTotalContext } from './context';

const QuoteTableRowGroup: FC<{ quotes: Quote[]; type: QuoteType }> = ({ quotes, type }) => {
  const { maxTotal, setMaxTotal } = useContext(MaxTotalContext);

  const { processedQuotesWithTotals, runningTotal } = useMemo(() => {
    const processedQuotes: (Quote & { total: number })[] = quotes.map((q) => ({
      ...q,
      total: 0,
    }));
    let running = 0;
    for (
      let i = type === 'BUY' ? 0 : quotes.length - 1;
      type === 'BUY' ? i < quotes.length : i >= 0;
      type === 'BUY' ? i++ : i--
    ) {
      running += quotes[i].size;

      processedQuotes[i] = {
        ...processedQuotes[i],
        total: running,
      };
    }

    return { processedQuotesWithTotals: processedQuotes, runningTotal: running };
  }, [quotes, type]);

  useEffect(() => {
    if (runningTotal > maxTotal) {
      setMaxTotal(runningTotal);
    }
  }, [runningTotal, maxTotal, setMaxTotal]);

  return processedQuotesWithTotals.map((quote, index) => (
    <QuoteTableRow key={index} quote={quote} type={type} />
  ));
};

export default QuoteTableRowGroup;
