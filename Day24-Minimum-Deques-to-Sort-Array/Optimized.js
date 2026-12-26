
class Solution {
    /**
     * @param {number[]} arr
     * @returns {number}
     */
    minDeques(arr) {
        const n = arr.length;

        // Store original indices
        const indices = Array.from(
            { length: n },
            (_, i) => i
        );

        // Sort indices according to array values
        indices.sort((a, b) => arr[a] - arr[b]);

        let peaks = 0;

        // Count local peaks
        for (let i = 1; i < n - 1; i++) {
            if (
                indices[i] > indices[i - 1] &&
                indices[i] > indices[i + 1]
            ) {
                peaks++;
            }
        }

        return peaks + 1;
    }
}
