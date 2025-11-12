export type QuoteSide = 'BUY' | 'SELL';

export type Direction = 'UP' | 'DOWN' | 'UNCHANGED';

export type Quote = {
  price: number;
  size: number;
};

export type RawLastPriceMessage = {
  topic: 'tradeHistoryApi';
  data: [
    {
      symbol: 'BTCPFC';
      side: QuoteSide;
      size: number;
      price: number;
      tradeId: number;
      timestamp: number;
    },
  ];
};

export type OrderBookData = {
  data?: {
    bids: Array<[number, number]>;
    asks: Array<[number, number]>;
  };
};

export type RawOrderBookMessage = {
  topic: string;
  data: {
    bids: Array<[string, string]>;
    asks: Array<[string, string]>;
    seqNum: number;
    prevSeqNum: number;
    type: 'snapshot' | 'update';
    symbol: 'BTCPFC';
    timestamp: number;
  };
};
