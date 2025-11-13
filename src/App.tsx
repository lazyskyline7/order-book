import { useMemo } from 'react';
import { TotalSumContext } from './context';
import LastPrice from './LastPrice';
import useOrderBook from './hooks/useOrderBook';
import QuoteTableRow from './QuoteTableRow';
import QuoteTableHeader from './QuoteTableHeader';

function App() {
  const { orderBookData } = useOrderBook();

  const totalSum = useMemo(() => {
    if (!orderBookData) return 0;
    const asksTotal = orderBookData.asks.length > 0 ? orderBookData.asks[0].total : 0;
    const bidsTotal =
      orderBookData.bids.length > 0 ? orderBookData.bids[orderBookData.bids.length - 1].total : 0;

    return bidsTotal + asksTotal;
  }, [orderBookData]);

  return (
    <div className="flex items-center justify-center">
      <div className="w-[320px]">
        <div className="border-b border-[#8698aa20] p-2 text-xl font-semibold">Order Book</div>
        <TotalSumContext.Provider value={totalSum}>
          <div className="grid grid-cols-[110px_80px_126px] gap-0.5">
            <QuoteTableHeader />
            {orderBookData &&
              orderBookData.asks.map((quote) => (
                <QuoteTableRow key={quote.price} quote={quote} type="ASK" />
              ))}
            <LastPrice />
            {orderBookData &&
              orderBookData.bids.map((quote) => (
                <QuoteTableRow key={quote.price} quote={quote} type="BID" />
              ))}
          </div>
        </TotalSumContext.Provider>
      </div>
    </div>
  );
}

export default App;
