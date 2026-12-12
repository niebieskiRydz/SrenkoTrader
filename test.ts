import { type Binary, type Result } from "./types";

export const testModel = (srenko: Binary, gap: number): Result => {
    let guessed = 0;
    let points = 0;

    for (let i = 1; i <= srenko.length -1; i ++) {
        if (srenko[i-1] === srenko[i]) {
            guessed++;
            points+=gap;
        }
        else points-=gap;
    }

    let total = srenko.length - 1;
    return {
        gap: gap,
        corectness: Number((guessed / total * 100).toFixed()),
        points: points,
    }
}
