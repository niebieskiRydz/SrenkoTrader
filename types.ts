export type CandleType = {
    time: string,   // format '21.09.2026 16:06:00'
    openPrice: string,
    closePrice: string,
    lowPrice: string,
    highPrice: string,
    position: Position | undefined;
    srenko: Srenko | undefined;
};

export type Candles = Array<CandleType>;

export type Srenko = {
    openTime: string,   // format '21.09.2026 16:06:00'
    closeTime: string,   // format '21.09.2026 16:06:00'
    lowPoint: number,
    highPoint: number,
    breakout?: number, // 0 or 1
};

export type Srenkos = Array<Srenko>;

export type Binary = Array<number>;

export enum Winner {
    zero = '0',
    one = '1',
    tie = 'tie'
};

export type ListEntry = {
    combination: string,
    count0?: number,
    count1?: number,
    winner: Winner,
    probability: number,
    occurences: number,
};

export type List = Array<ListEntry>;

export enum Color {
    red = 'RED',
    green = 'GREEN',
    neutral = 'BLUE',
};

export type Result = {
    gap: number,
    corectness: number,
    points: number,
}

export type Results = Array<Result>;
