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
      quotes[i] = { price, size, total: acc };
    }
  } else {
    for (let i = n - 1; i >= 0; i--) {
      const [priceStr, sizeStr] = rawQuotes[i];
      let price = Number.parseFloat(priceStr);
      let size = Number.parseFloat(sizeStr);
      price = Number.isFinite(price) ? price : 0;
      size = Number.isFinite(size) ? size : 0;
      acc += size;
      quotes[i] = { price, size, total: acc };
    }
  }

  return quotes;
};

export const mergeQuotes = (
  currentQuotes: Quote[],
  deltaQuotes: RawQuote[],
  type: QuoteType,
  limit?: number
): Quote[] => {
  const quotes = [...currentQuotes];
  deltaQuotes.forEach(([priceStr, sizeStr]) => {
    const price = Number.parseFloat(priceStr);
    const size = Number.parseFloat(sizeStr);

    const index = quotes.findIndex((quote) => quote.price === price);
    if (index !== -1) {
      // Update existing quote
      if (size === 0) {
        // Remove quote if size is zero
        quotes.splice(index, 1);
      } else {
        quotes[index].size = size;
      }
    } else {
      // Add new quote
      if (size > 0) {
        quotes.push({ price, size, total: 0 });
      }
    }
  });

  // Sort quotes in descending order by price
  quotes.sort((a, b) => b.price - a.price);

  // Recalculate totals
  let acc = 0;
  const n = limit && limit > 0 ? Math.min(limit, quotes.length) : quotes.length;
  const quotesToReturn: Quote[] = new Array(n);

  if (type === 'BID') {
    for (let i = 0; i < n; i++) {
      const { size } = quotes[i];
      acc += size;
      quotesToReturn[i] = { ...quotes[i], total: acc };
    }
  } else {
    for (let i = n - 1; i >= 0; i--) {
      const { size } = quotes[i];
      acc += size;
      quotesToReturn[i] = { ...quotes[i], total: acc };
    }
  }

  return quotesToReturn;
};
