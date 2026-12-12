import type { Candles } from "./types";
import { readFile } from 'fs/promises';
import * as fs from 'fs/promises';

export const readCandles = async (year: number): Promise<Candles> => {
    const files = await fs.readdir('./data/');
    const filename = files.find(file => file.startsWith(year.toString()));
    const data = await readFile(`./data/${filename}`, 'utf-8');
    const btcHistory: Candles = JSON.parse(data);
    return btcHistory;
};

export const getData = async () => {
    const data2024 = await readCandles(2024);
    const data2025 = await readCandles(2025);
    const data2026 = await readCandles(2026);
    return [...data2024, ...data2025, ...data2026];
}
