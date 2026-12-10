function maxPoint(arr, k) {
    let n = arr.length
    let left = 0
    let totalSum = arr.reduce((a, b) => a + b, 0);
    if (k === n) return totalSum
    let windowSize = n - k
    let windowSum = 0
    let minSum = Infinity

    for (let right = 0; right < n; right++) {
        windowSum += arr[right]
        if (right - left + 1 === windowSize) {
            minSum = Math.min(minSum, windowSum)
            windowSum -= arr[left]
            left++
        }


    }

    return totalSum - minSum


}