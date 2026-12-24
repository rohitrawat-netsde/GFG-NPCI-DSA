
/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number}
 */

class Solution {
    longestEqualK(arr, k) {
        let n = arr.length;
        let ans = 0;

        for (let i = 0; i < n; i++) {
            let maxVal = 0;
            let sum = 0;

            for (let j = i; j < n; j++) {
                maxVal = Math.max(maxVal, arr[j]);
                sum += arr[j];

                let len = j - i + 1;
                let cost = maxVal * len - sum;

                if (cost <= k) {
                    ans = Math.max(ans, len);
                }
            }
        }

        return ans;
    }
}
