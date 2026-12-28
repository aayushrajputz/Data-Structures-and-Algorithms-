function dailyTemp(temp) {
    let n = temp.length
    let res = new Array(n).fill(0)
    let stack = []

    for (let i = 0; i < n; i++) {
        while (stack.length > 0 && temp[i] > temp[stack[stack.length - 1]]) {
            let prevIdx = stack.pop()
            res[prevIdx] = i - prevIdx
        }
        stack.push(i)
    }
    return res
}