function longestArray(nums) {
    let maxSum = 0
    let sum = 0
    let map = new Map()

    for (let i = 0; i < nums.length; i++) {
        sum += (nums[i] === 0 ? -1 : 1);

        if (sum === 0) {
            maxSum = i + 1
        } else if (map.has(sum)) {
            maxSum = Math.max(maxSum, i - map.get(sum))
        } else {
            map.set(sum, i)
        }
    }
    return maxSum
}