/**
 * Problem: Longest Substring Without Repeating Characters (LeetCode 3)
 * Difficulty: Medium
 * Pattern: Sliding Window
 */

function lengthOfLongestSubstring(s) {
    let maxLen = 0
    let left = 0

    let set = new Set()

    for (let right = 0; right < s.length; right++) {
        while (set.has(s[right])) {
            set.delete(s[left]);
            left++;
        }

        set.add(s[right])
        maxLen = Math.max(maxLen, right - left + 1)
    }
    return maxLen
}


// Test cases
console.log("Result 1:", lengthOfLongestSubstring("abcabcbb")); // Expected: 3 ("abc")
console.log("Result 2:", lengthOfLongestSubstring("bbbbb"));    // Expected: 1 ("b")
console.log("Result 3:", lengthOfLongestSubstring("pwwkew"));   // Expected: 3 ("wke")
