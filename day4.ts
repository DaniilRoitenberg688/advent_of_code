import fs from "fs";

function solution() {
    let data: string[] = fs.readFileSync("inputs/day4.txt", "utf8").split("\n").filter((x) => x)
    let res = 0
    for (let i of data) {
        let elems = Array.from(new Set<string>(i))
        for (let len = elems.length; len < i.length; len++) {
            let sub_line = i.slice(0, len)
            if (!sub_line.includes("?")) {
                let to_check: string = sub_line.repeat(Math.floor(i.length / len) + 1)
                if (to_check.includes(i)) {
                    res += sub_line.length
                    break
                }
            }
        }
    }
    console.log(res)

}

solution()
