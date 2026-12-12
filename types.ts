export type CandleType = {
    time: string,   // format '21.09.2026 16:06'
    openPrice: string,
    closePrice: string,
    lowPrice: string,
    highPrice: string,
    position: Position | undefined;
    srenko: Srenko | undefined;
};

export type Candles = Array<CandleType>;

export type Srenko = {
    direction: number, // 0 or 1
    openTime: string, // format '21.09.2026 16:06'
    closeTime: string, // format '21.09.2026 16:06'
    lowPoint: number,
    highPoint: number,
};

export type Srenkos = Array<Srenko>;

export type Binary = Array<number>;

export enum Color {
    red = 'RED',
    green = 'GREEN',
    neutral = 'BLUE',
};

export type Result = {
    gap: number,
    winRate: number,
    assets: number,
    result: number // %
}

export type Results = Array<Result>;
