
class Solution {
    /**
     * @param {number[]} times
     * @returns {number}
     */
    minTime(times) {
        const arr = [...times].sort((a, b) => a - b);

        let total = 0;
        let n = arr.length;

        while (n > 3) {
            const a = arr[0];
            const b = arr[1];
            const c = arr[n - 2];
            const d = arr[n - 1];

            const strategyA = a + 2 * b + d;
            const strategyB = 2 * a + c + d;

            total += Math.min(strategyA, strategyB);
            n -= 2;
        }

        if (n === 3) {
            total += arr[0] + arr[1] + arr[2];
        } else if (n === 2) {
            total += arr[1];
        } else if (n === 1) {
            total += arr[0];
        }

        return total;
    }
}
