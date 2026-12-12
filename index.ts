import { type Results } from "./types";
import { getSrenko } from "./srenko";
import { getResults } from "./results";
import { getData } from "./reader";

const data = await getData();

let results: Results = [];

const doSrenko = (gap: number) => {
    const srenko = getSrenko(data, gap);
    const result = getResults(srenko, gap);
    results.push(result);
}

for (let gap = 500;  gap <= 5000; gap += 250) doSrenko(gap);

console.log();
console.log('RESULTS');
results.sort((a, b) => b.points - a.points);
results.forEach(setup => console.log('gap', setup.gap, setup.winRate + '%', setup.points + ' points'));
