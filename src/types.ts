export type QuoteType = 'BID' | 'ASK';

export type Direction = 'UP' | 'DOWN' | 'UNCHANGED';

export type Quote = {
  price: number;
  size: number;
  total: number;
};

export type RawLastPriceMessage = {
  topic: 'tradeHistoryApi';
  data: [
    {
      symbol: 'BTCPFC';
      side: 'BUY' | 'SELL';
      size: number;
      price: number;
      tradeId: number;
      timestamp: number;
    },
  ];
};

export type OrderBookData = {
  asks: Array<Quote>;
  bids: Array<Quote>;
};

// A raw quote is represented as a tuple: [price, size]
export type RawQuote = [string, string];

export type RawOrderBookMessage = {
  topic: string;
  data: {
    bids: Array<RawQuote>;
    asks: Array<RawQuote>;
    seqNum: number;
    prevSeqNum: number;
    type: 'snapshot' | 'delta';
    symbol: 'BTCPFC';
    timestamp: number;
  };
};
