import type { CandleType, Candles, Srenkos } from "./types";

export const formatSrenko = (candles: Candles, gap: number): Srenkos => {

    let lowPoint: number | undefined = undefined;
    let highPoint: number | undefined = undefined;
    let srenkos: Srenkos = [];

    const addSrenko = (direction: number, candle: CandleType) => {
        if (lowPoint === undefined || highPoint === undefined) return;

        if (direction === 1) {
            lowPoint = highPoint;
            highPoint = lowPoint + gap;
        }
        else {
            highPoint = lowPoint;
            lowPoint = highPoint - gap;
        }

        if (srenkos.length > 0) {
            srenkos[srenkos.length - 1].closeTime = candle.time;
        }

        srenkos.push({
            openTime: candle.time,
            closeTime: '',
            lowPoint: lowPoint,
            highPoint: highPoint,
            breakout: direction,
        });
    }

    candles.forEach(candle => {
        const price = Number(candle.closePrice);

        if (!Number.isFinite(price)) return;

        if (lowPoint === undefined || highPoint === undefined) {
            lowPoint = price;
            highPoint = price + gap;
        }
        else {
            while (price >= highPoint + gap) addSrenko(1, candle);
            while (price <= lowPoint - gap) addSrenko(0, candle);
        }
    });

    if (srenkos.length > 0 && candles.length > 0) {
        srenkos[srenkos.length - 1].closeTime = candles[candles.length - 1].time;
    }

    return srenkos;
}
