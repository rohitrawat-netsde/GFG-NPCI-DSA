
class Solution {
    pointCounts(n, intervals) {
        const result = new Array(n + 1).fill(0);

        // Store difference updates directly in result
        for (const [l, r, count] of intervals) {
            result[l] += count;
            result[r + 1] -= count;
        }

        // Convert difference array to actual values
        for (let i = 1; i < n; i++) {
            result[i] += result[i - 1];
        }

        // Remove extra element
        result.length = n;

        return result;
    }
}
