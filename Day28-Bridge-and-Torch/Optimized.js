
class Solution {
    /**
     * @param {number[]} times
     * @returns {number}
     */
    minTime(times) {
        times.sort((a, b) => a - b);

        const n = times.length;

        if (n === 0) return 0;
        if (n === 1) return times[0];
        if (n === 2) return times[1];
        if (n === 3) {
            return times[0] + times[1] + times[2];
        }

        let left = 0;
        let right = n - 1;
        let total = 0;

        while (right - left + 1 > 3) {
            const a = times[left];
            const b = times[left + 1];
            const c = times[right - 1];
            const d = times[right];

            const option1 = a + 2 * b + d;
            const option2 = 2 * a + c + d;

            total += Math.min(option1, option2);

            right -= 2;
        }

        if (right - left + 1 === 3) {
            total += times[left] +
                     times[left + 1] +
                     times[right];
        } else if (right - left + 1 === 2) {
            total += times[right];
        } else if (right - left + 1 === 1) {
            total += times[left];
        }

        return total;
    }
}
