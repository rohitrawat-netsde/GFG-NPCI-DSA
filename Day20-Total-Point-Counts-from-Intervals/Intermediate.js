
class Solution {
    pointCounts(n, intervals) {
        const diff = new Array(n + 1).fill(0);

        // Apply range updates
        for (const [l, r, count] of intervals) {
            diff[l] += count;
            diff[r + 1] -= count;
        }

        // Build final result using prefix sum
        const result = new Array(n).fill(0);

        let sum = 0;

        for (let i = 0; i < n; i++) {
            sum += diff[i];
            result[i] = sum;
        }

        return result;
    }
}
