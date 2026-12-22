function minimizedMaximum(n, quantities) {
    let left = 1
    let right = Math.max(...quantities)

    while (left < right) {
        let mid = Math.floor((left + right) / 2)

        let stores = 0
        for (let q of quantities) {
            stores += Math.ceil(q / mid)
        }
        if (stores <= n) {
            right = mid
        } else {
            left = mid + 1
        }
    }
    return left
} 