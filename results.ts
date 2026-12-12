import { type Binary, type Result, type Srenkos } from "./types";

const fee = 0.7;
const leverage = 10;
const entryAssets = 100;
let assets = entryAssets;

export const getResults = (srenko: Srenkos, gap: number): Result => {
    let guessed = 0;
    let points = 0;

    for (let i = 1; i <= srenko.length -1; i ++) {
        if (srenko[i-1].direction === srenko[i].direction) {
            guessed++;
            points += gap;
        }
        else points -= gap;
    }

    return {
        gap: gap,
        winRate: Number((guessed / (srenko.length - 1) * 100).toFixed()),
        points: points,
    }
}
