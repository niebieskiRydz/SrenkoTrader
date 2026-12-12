import { type Result, type Srenkos } from "./types";

const fee = 0.7;
const leverage = 10;
const entryAssets = 100;
const useUpdatedssets = true;


const logGap = 250;
const shouldLog = true;

export const getResults = (srenko: Srenkos, gap: number): Result => {
    let wins = 0;
    let assets = entryAssets;

    for (let i = 1; i <= srenko.length -1; i ++) {
        const base = useUpdatedssets ? assets : entryAssets;
        const entryPrice = srenko[i].direction === 1 ? srenko[i].lowPoint: srenko[i].highPoint;
        const pricePercentChange = gap / entryPrice * 100;
        const assetsDifference = pricePercentChange * base * leverage / 100;

        if (shouldLog && gap === logGap){
            console.log('----------------------------');
            console.log('i', i);
            console.log('base', base);
            console.log('entryPrice', entryPrice);
            console.log('pricePercentChange', pricePercentChange);
            console.log('assetsDifference', assetsDifference);
            if (srenko[i-1].direction === srenko[i].direction) console.log('WIN');
            else console.log('LOSS');
            if (gap === logGap) console.log('assetsBefore', assets);
        }
        
        if (srenko[i-1].direction === srenko[i].direction) {
            wins++;
            assets += assetsDifference;
        }
        else assets -= assetsDifference;

        if (shouldLog && gap === logGap) console.log('assetsAfter', assets);
    }

    return {
        gap: gap,
        winRate: Number((wins / (srenko.length - 1) * 100).toFixed()),
        assets: Number(assets.toFixed()),
        result: Number(((assets - entryAssets) / entryAssets * 100).toFixed())
    }
}
