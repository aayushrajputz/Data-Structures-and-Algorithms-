function maxDistance(position, m) {
    position.sort((a, b) => a - b)
    let n = position.length
    let ans = 0

    let left = 1
    let right = position[n - 1] - position[0]

    while (left <= right) {
        let mid = Math.floor((left + right) / 2)
        let count = 1
        let lastPos = position[0]
        for (let i = 1; i < n; i++) {
            if (position[i] - lastPos >= mid) {
                count++;
                lastPos = position[i];
            }
        }
        if (count >= m) {
            ans = mid
            left = mid + 1
        } else {
            right = mid - 1
        }

    }
    return ans

}

console.log(maxDistance([5, 4, 3, 2, 1, 1000000000], 2))