import { useState } from 'react';
import QuoteTableRowGroup from './QuoteTableRowGroup';
import type { Quote } from './types';
import { MaxTotalContext } from './context';
import LastPrice from './LastPrice';
import useOrderBook from './hooks/useOrderBook';

const SELL_MOCK_QUOTES: Quote[] = [
  { price: 10123.45, size: 3 },
  { price: 10122.0, size: 4 },
  { price: 10120.75, size: 5 },
  { price: 10119.5, size: 2 },
  { price: 10118.25, size: 6 },
];

const BUY_MOCK_QUOTES: Quote[] = [
  { price: 10117.0, size: 5 },
  { price: 10115.75, size: 3 },
  { price: 10114.5, size: 4 },
  { price: 10113.25, size: 2 },
  { price: 10112.0, size: 7 },
];

function App() {
  const [maxTotal, setMaxTotal] = useState(0);

  return (
    <MaxTotalContext.Provider value={{ maxTotal, setMaxTotal }}>
      <div className="flex items-center justify-center">
        <div className="w-[320px]">
          <div className="border-b border-[#8698aa20] p-2 text-xl font-semibold">Order Book</div>
          <div className="grid grid-cols-[2fr_1fr_3fr] gap-0.5">
            <QuoteTableHeader />
            <QuoteTableRowGroup quotes={SELL_MOCK_QUOTES} side="SELL" />
            <LastPrice />
            <QuoteTableRowGroup quotes={BUY_MOCK_QUOTES} side="BUY" />
          </div>
        </div>
      </div>
    </MaxTotalContext.Provider>
  );
}const QuoteTableHeader = () => (
  <>
    <div className="justify-self-center p-1 text-center font-[11px] text-brand-quoteHeaderText">
      Price (USD)
    </div>
    <div className="justify-self-end p-1 text-right font-[11px] text-brand-quoteHeaderText">Size</div>
    <div className="justify-self-end p-1 text-right font-[11px] text-brand-quoteHeaderText">Total</div>
  </>
);

export default App;
