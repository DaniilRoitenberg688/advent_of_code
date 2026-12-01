import {readFileSync} from 'node:fs';

function solution1() {
    let data: string = readFileSync("inputs/day11.txt", "utf8")
    let with_numbers = new Map<string, number>();
    for (let i of data.split("\n")) {
        with_numbers.set(i, (with_numbers.get(i) || 0) + 1);
    }
    let n = Array.from(with_numbers).sort((a, b) => {
        return a[1] - b[1]
    });
    console.log(n);
    console.log(n[0][0] * n[1][0] * n[3][0])
}
solution1()
