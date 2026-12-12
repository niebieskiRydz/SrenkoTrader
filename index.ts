import { formatSrenko } from "./srenko";
import { getData } from "./reader";
import { testModel } from "./test";
import { type Setups } from "./types";

const data = await getData();

let setups: Setups = [];

const doSrenko = (gap: number) => {
    const testSrenko = formatSrenko(data, gap);
    const testResult = testModel(testSrenko, gap);
    setups.push({gap: gap, testResult: testResult});
}

for (let gap = 500;  gap <= 5000; gap += 250) {
    doSrenko(gap);
}

console.log();
console.log('RESULTS');
setups.sort((a, b) => b.testResult.points - a.testResult.points);
setups.forEach(setup => console.log('gap', setup.gap, setup.testResult.corectness + '%', setup.testResult.points + ' points'));
