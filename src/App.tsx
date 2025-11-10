import type { FC } from 'react';
import { formatNumber } from './utils';

function App() {
  return (
    <div className="flex items-center justify-center">
      <div className="w-[320px]">
        <div className="border-b border-[#8698aa20] p-2 text-xl font-semibold">Order Book</div>
          <div className="grid grid-cols-3">
            <QuoteTableHeader />
            <QuoteTableRow price={10123.45} size={3} total={3} />
            <QuoteTableRow price={10122.0} size={4} total={4} />
            <QuoteTableRow price={10120.75} size={5} total={5} />
          </div>
      </div>
    </div>
  );
}

const QuoteTableHeader = () => (
  <>
    <div className="justify-self-center p-1 text-center font-[11px] text-[#8698aa]">
      Price (USD)
    </div>
    <div className="justify-self-end p-1 text-right font-[11px] text-[#8698aa]">Size</div>
    <div className="justify-self-end p-1 text-right font-[11px] text-[#8698aa]">Total</div>
  </>
);

const QuoteTableRow: FC<{ price: number; size: number; total: number }> = ({
  price,
  size,
  total,
}) => {
  return (
    <>
  <div className="justify-self-center p-1 text-center">{formatNumber(price)}</div>
  <div className="justify-self-end p-1 text-right">{formatNumber(size)}</div>
  <div className="justify-self-end p-1 text-right">{formatNumber(total)}</div>
    </>
  );
};

export default App;
