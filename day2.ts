import {readFileSync} from 'node:fs';

const letter_order: Array<string> = ['r', 'o', 'y', 'g', 'b', 'v']



function solution1() {
    let data = readFileSync("inputs/day2.txt", "utf8").trim()
    let current_letter = "r"
    let res = 0
    for (let s of data) {
        if (s === current_letter) {
            res += 6
        } else {
            if (letter_order.indexOf(current_letter) < letter_order.indexOf(s)) {
                res += letter_order.indexOf(s) - letter_order.indexOf(current_letter)
            } else {
                res += 6 - letter_order.indexOf(current_letter) + letter_order.indexOf(s)
            }
        }
        current_letter = s
    }
    console.log(res)

}



function solution2() {
    let data = readFileSync("inputs/day2.txt", "utf8").trim()
    data = Array.from(data)
    let current_letter = "r"
    let res = 0

    while (data.length !== 0) {
        if (data.includes(current_letter)) {
            res += 6
            data.splice(data.indexOf(current_letter), 1)

        } else {
            let found = false;
            for (let i = letter_order.indexOf(current_letter) - 1; i >= 0; i--) {
                let letter = letter_order[i] || "r"
                if (data.includes(letter)) {
                    res += 6 - (letter_order.indexOf(current_letter) - i)
                    current_letter = letter
                    data.splice(data.indexOf(letter), 1)
                    found = true
                    break
                }
            }
            if (!found) {
                for (let i = 5; i > letter_order.indexOf(current_letter); i--) {
                    let letter = letter_order[i] || "r"
                    if (data.includes(letter)) {
                        res += i - letter_order.indexOf(current_letter)
                        current_letter = letter
                        data.splice(data.indexOf(letter), 1)
                        break
                    }
                }
            }
        }

    }

    console.log(res)

}



//solution1()
solution2()
