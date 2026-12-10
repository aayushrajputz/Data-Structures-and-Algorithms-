function numSubarray(nums, k) {
    if (k <= 1) return 0;
    let n = nums.length
    let left = 0
    let prod = 1
    let count = 0


    for (let right = 0; right < n; right++) {
        prod *= nums[right]

        while (prod >= k) {
            prod /= nums[left]
            left++
        }
        count += (right - left + 1)
    }
    return count
}

console.log(numSubarray([10, 5, 2, 6], 100))