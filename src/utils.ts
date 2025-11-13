import type { Quote, QuoteType, RawQuote } from './types';

const formatterCache = new Map<string, Intl.NumberFormat>();
export const formatNumber = (value: number, options?: Intl.NumberFormatOptions) => {
  if (typeof value !== 'number' || !Number.isFinite(value)) return String(value);
  const key = JSON.stringify(options ?? {});
  let fmt = formatterCache.get(key);
  if (!fmt) {
    fmt = new Intl.NumberFormat('en-US', options);
    formatterCache.set(key, fmt);
  }
  return fmt.format(value);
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

  if (type === 'ASK') {
    for (let i = n - 1; i >= 0; i--) {
      const [price, sizeStr] = rawQuotes[i];
      let size = Number.parseFloat(sizeStr);
      size = Number.isFinite(size) ? size : 0;
      acc += size;
      quotes[i] = { price, size, total: acc };
    }
  } else {
    for (let i = 0; i < n; i++) {
      const [price, sizeStr] = rawQuotes[i];
      let size = Number.parseFloat(sizeStr);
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
  let needSort = false;
  deltaQuotes.forEach(([price, sizeStr]) => {
    const size = Number.parseFloat(sizeStr);

    const index = quotes.findIndex((quote) => quote.price === price);
    if (index !== -1) {
      if (size === 0) {
        // Remove quote if size is zero
        quotes.splice(index, 1);
      } else if (quotes[index].size !== size) {
        // Only update if size actually changed
        quotes[index].size = size;
      }
    } else if (size > 0) {
      quotes.push({ price, size, total: 0 });
      needSort = true;
    }
  });

  if (needSort) {
    quotes.sort((a, b) => Number.parseFloat(b.price) - Number.parseFloat(a.price));
  }

  // Recalculate totals, reusing objects where total hasn't changed
  let acc = 0;
  const n = limit && limit > 0 ? Math.min(limit, quotes.length) : quotes.length;
  const quotesToReturn: Quote[] = new Array(n);

  if (type === 'ASK') {
    for (let i = n - 1; i >= 0; i--) {
      acc += quotes[i].size;
      // Only create new object if total actually changed
      if (quotes[i].total !== acc) {
        quotesToReturn[i] = { ...quotes[i], total: acc };
      } else {
        quotesToReturn[i] = quotes[i];
      }
    }
  } else {
    for (let i = 0; i < n; i++) {
      acc += quotes[i].size;
      if (quotes[i].total !== acc) {
        quotesToReturn[i] = { ...quotes[i], total: acc };
      } else {
        quotesToReturn[i] = quotes[i];
      }
    }
  }

  return quotesToReturn;
};
