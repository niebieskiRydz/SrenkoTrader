
import { colorText } from "./helper";

import { Color, Winner, type Binary, type List } from "./types";

const generateListBase = (number: number): Array<string> => {
    const combinations: Array<string> = [];
    for (let i = 0; i < 2 ** number; i++) combinations.push( i.toString(2).padStart(number, "0"));
    return combinations;
}

export const generateList = (srenko: Binary, combinationLength: number): List => {
    let listBase = generateListBase(combinationLength);
    let list: List = [];

    for (let i = 0; i < listBase.length; i++) {
        const combination = listBase[i];
        let count0 = 0;
        let count1 = 0;
        let occurences = 0;

        for (let j = combinationLength; j < srenko.length; j ++) {
            let potentialCombination = srenko.slice(j - combinationLength, j).join("");
            if (potentialCombination === combination) {
                if (srenko[j] === 0) count0++;
                else if (srenko[j] === 1) count1++;
                occurences++;
            }
        }

        let winner: Winner = Winner.tie;
        let probability = 50;

        if (count0 > count1) {
            winner = Winner.zero;
            probability = count0 / (count0 + count1) * 100;
        }

        else if (count1 > count0) {
            winner = Winner.one;
            probability = count1 / (count0 + count1) * 100;
        }

        list.push({
            combination: listBase[i],
            count0: count0,
            count1: count1,
            winner: winner,
            probability: Number(probability.toFixed()),
            occurences: occurences
        });

    };

    return list;
}

export const logList = (list: List) => {
    list.forEach(entry => {
        console.log(entry.combination + ' | ' + colorText(entry.winner, Color.red) + ' | ' + colorText(entry.probability + '%', Color.red) + ' | Occurences ' + colorText(entry.occurences, Color.red));
    });
}
