export type QuoteSide = 'BUY' | 'SELL';

export type Direction = 'UP' | 'DOWN' | 'UNCHANGED';

export type Quote = {
  price: number;
  size: number;
};

export type RawLastPriceMessage = {
  topic: 'tradeHistoryApi';
  data: Array<{
    symbol: 'BTCPFC';
    side: QuoteSide;
    size: number;
    price: number;
    tradeId: number;
    timestamp: number;
  }>;
};

export type OrderBookData = {
  data?: {
    bids: Array<[number, number]>;
    asks: Array<[number, number]>;
  };
};

/**
 * Raw message shape observed from the BTSE feed (sample provided in #sym:a).
 * Note: prices and sizes are strings in the raw payload (e.g. ["103325.0","30500"]).
 */
export type RawOrderBookMessage = {
  topic: string;
  data: {
    bids: Array<[string, string]>;
    asks: Array<[string, string]>;
    seqNum: number;
    prevSeqNum: number;
    type: 'snapshot' | 'update'; // e.g. 'snapshot' or 'update'
    symbol: 'BTCPFC';
    timestamp: number;
  };
};
