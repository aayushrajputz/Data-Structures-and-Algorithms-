function minimumSize(nums, k) {
    let left = 1
    let right = Math.max(...nums)

    while (left < right) {
        let mid = Math.floor((left + right) / 2)
        let ops = 0

        for (let x of nums) {
            ops += Math.ceil(x / mid) - 1
        }
        if (ops <= k) {
            right = mid
        } else {
            left = mid + 1
        }
    }
    return left
}