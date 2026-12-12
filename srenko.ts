import type { Binary, Candles } from "./types";

export const formatSrenko = (candles: Candles, gap: number): Binary => {

    let lowPoint: number | undefined = undefined;
    let highPoint: number | undefined = undefined;
    let renkos: Binary = [];

    const addSrenko = (direction: number) => {
        if (lowPoint === undefined || highPoint === undefined) return;

        if (direction === 1) {
            lowPoint = highPoint;
            highPoint = lowPoint + gap;
        }
        else {
            highPoint = lowPoint;
            lowPoint = highPoint - gap;
        }
        renkos.push(direction);
    }

    candles.forEach(candle => {
        const price = Number(candle.closePrice);

        if (!Number.isFinite(price)) return;

        if (lowPoint === undefined || highPoint === undefined) {
            lowPoint = price;
            highPoint = price + gap;
        }
        else {
            while (price >= highPoint + gap) addSrenko(1);
            while (price <= lowPoint - gap) addSrenko(0);
        }
    });

    return renkos;
}
