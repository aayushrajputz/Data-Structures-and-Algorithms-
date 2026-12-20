function topKF(nums, k) {
    let map = new Map()

    let bucket = Array.from({ length: nums.length + 1 }, () => [])

    for (let num of nums) {
        map.set(num, (map.get(num) || 0) + 1)

    }
    for (let [num, freq] of map) {
        bucket[freq].push(num);
    }
    let res = []
    for (let i = bucket.length - 1; i >= 1; i--) {
        for (let num of bucket[i]) {
            res.push(num);
            if (res.length === k) return res

        }
    }
    return res

}