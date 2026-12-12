import { formatSrenko } from "./srenko";
import { getData } from "./reader";
import { testModel } from "./test";
import { type Results } from "./types";

const data = await getData();

let results: Results = [];

const doSrenko = (gap: number) => {
    const srenko = formatSrenko(data, gap);
    const result = testModel(srenko, gap);
    results.push(result);
}

for (let gap = 500;  gap <= 5000; gap += 250) doSrenko(gap);

console.log();
console.log('RESULTS');
results.sort((a, b) => b.points - a.points);
results.forEach(setup => console.log('gap', setup.gap, setup.corectness + '%', setup.points + ' points'));
