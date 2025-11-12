import type { Quote, QuoteType, RawQuote } from './types';

export const formatNumber = (value: number, options?: Intl.NumberFormatOptions) => {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    // For non-finite numbers, fall back to built-in string conversion
    return String(value);
  }

  return new Intl.NumberFormat('en-US', options).format(value);
};

// Raw quotes are in descending order
export const processRawQuotes = (
  rawQuotes: RawQuote[],
  type: QuoteType,
  limit?: number
): Quote[] => {
  const n = limit && limit > 0 ? Math.min(limit, rawQuotes.length) : rawQuotes.length;

  const quotes: Quote[] = new Array(n);
  let acc = 0;

  if (type === 'BID') {
    for (let i = 0; i < n; i++) {
      const [priceStr, sizeStr] = rawQuotes[i];
      let price = Number.parseFloat(priceStr);
      let size = Number.parseFloat(sizeStr);
      price = Number.isFinite(price) ? price : 0;
      size = Number.isFinite(size) ? size : 0;
      acc += size;
      quotes[i] = { price, size , total: acc };
    }
  } else {
    for (let i = n - 1; i >= 0; i--) {
      const [priceStr, sizeStr] = rawQuotes[i];
      let price = Number.parseFloat(priceStr);
      let size = Number.parseFloat(sizeStr);
      price = Number.isFinite(price) ? price : 0;
      size = Number.isFinite(size) ? size : 0;
      acc += size;
      quotes[i] = { price, size , total: acc };
    }
  }

  return quotes;
};
