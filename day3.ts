import { readFileSync } from "fs"

function solution() {
    let data = readFileSync("inputs/day3.txt", "utf8").split('\n').map((x) => x).filter((x) => x).map((x) => Array.from(x))
    let coordinates: [number, number][] = []
    for (let i = 0; i < data.length; i++) {
        for (let j = 0; j < data[i].length; j++) {
            if (data[i][j] === "#") {
                coordinates.push([i, j])
            }
        }
    }
    let res = 0
    for (let [x, y] of coordinates) {
        for (let i = x + 1; i < data.length; i++) {
            if (coordinates.some(([cx, cy]) => cx === i && cy === y)) {
                if (coordinates.some(([cx, cy]) => cx === x && cy === y + (i - x)) &&
                    coordinates.some(([cx, cy]) => cx === i && cy === y + (i - x))) {
                    res++
                }
            }
        }
    }
    console.log(res)
}

function solution1() {
    let data = readFileSync("inputs/day3.txt", "utf8").split('\n').map((x) => x).filter((x) => x).map((x) => Array.from(x))
    let coordinates: [number, number][] = []
    for (let i = 0; i < data.length; i++) {
        for (let j = 0; j < data[i].length; j++) {
            if (data[i][j] === "#") {
                coordinates.push([i, j])
            }
        }
    }
    let res = 0
    for (let i = 0; i < coordinates.length; i++) {
        let [x, y] = coordinates[i]
        for (let j = i + 1; j < coordinates.length; j++) {
            let [x1, y1] = coordinates[j]
            let dif_x = x1 - x
            let dif_y = y1 - y
            let [x2, y2] = [x - dif_y, y + dif_x]
            let [x3, y3] = [x2 + dif_x, y2 + dif_y]
            if (coordinates.some(([cx, cy]) => cx === x2 && cy === y2) &&
                coordinates.some(([cx, cy]) => cx === x3 && cy === y3)) {
                res++
            }
        }
    }

    console.log(res / 2)
}

solution1()
