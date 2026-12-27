
class Solution {
    /**
     * @param {number} n
     * @param {number} l
     * @param {number} r
     * @returns {number[]}
     */
    bitonicArray(n, l, r) {

        let d = r - l;

        // Check whether construction is possible
        if (n > 2 * d + 1) {
            return [-1];
        }

        // Find minimum valid peak position
        let peak = Math.max(1, n - 1 - d);

        let ans = [];

        // Increasing part
        for (let i = 0; i <= peak; i++) {
            ans.push(r - peak + i);
        }

        // Decreasing part
        for (let i = 1; i < n - peak; i++) {
            ans.push(r - i);
        }

        return ans;
    }
}
