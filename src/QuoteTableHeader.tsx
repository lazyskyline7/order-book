import { memo } from 'react';

const QuoteTableHeader = () => (
  <>
    <div className="justify-self-center p-1 text-center font-[11px] text-brand-quoteHeaderText">
      Price (USD)
    </div>
    <div className="justify-self-end p-1 text-right font-[11px] text-brand-quoteHeaderText">
      Size
    </div>
    <div className="justify-self-end p-1 text-right font-[11px] text-brand-quoteHeaderText">
      Total
    </div>
  </>
);

export default memo(QuoteTableHeader);
