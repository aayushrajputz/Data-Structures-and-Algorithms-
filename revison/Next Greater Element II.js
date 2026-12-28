function nextGreaterEl(nums) {
    let n = nums.length;
    let res = new Array(n).fill(-1);
    let stack = [];

    for (let i = 0; i < 2 * n; i++) {
        let curr = nums[i % n]
        while (stack.length > 0 && curr > nums[stack[stack.length - 1]]) {
            let prevIdx = stack.pop()
            res[prevIdx] = curr

        }
        if (i < n) {
            return stack.push(i)
        }
    }
    return res
}