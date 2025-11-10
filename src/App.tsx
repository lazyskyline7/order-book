import QuoteTableRow from './QuoteTableRow';

function App() {
  return (
    <div className="flex items-center justify-center">
      <div className="w-[320px]">
        <div className="border-b border-[#8698aa20] p-2 text-xl font-semibold">Order Book</div>
        <div className="grid grid-cols-3 gap-0">
          <QuoteTableHeader />
          <QuoteTableRow price={10123.45} size={3} total={3} type="BUY" />
          <QuoteTableRow price={10122.0} size={4} total={4} type="BUY" />
          <QuoteTableRow price={10120.75} size={5} total={5} type="BUY" />
        </div>
      </div>
    </div>
  );
}

const QuoteTableHeader = () => (
  <>
    <div className="justify-self-center p-1 text-center font-[11px] text-[#8698AA]">
      Price (USD)
    </div>
    <div className="justify-self-end p-1 text-right font-[11px] text-[#8698AA]">Size</div>
    <div className="justify-self-end p-1 text-right font-[11px] text-[#8698AA]">Total</div>
  </>
);

export default App;
