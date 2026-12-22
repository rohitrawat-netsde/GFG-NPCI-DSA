
class Solution {
    pointCounts(n, intervals) {
        const result = new Array(n).fill(0);

        for (const [l, r, count] of intervals) {
            for (let i = l; i <= r; i++) {
                result[i] += count;
            }
        }

        return result;
    }
}
