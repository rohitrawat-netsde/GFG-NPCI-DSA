
class Solution {
    /**
     * @param {number[]} arr
     * @returns {number}
     */
    minDeques(arr) {
        const n = arr.length;

        const indices = Array.from(
            { length: n },
            (_, i) => i
        );

        indices.sort((a, b) => arr[a] - arr[b]);

        // rankAtPosition[i] = sorted rank of arr[i]
        const rankAtPosition = new Array(n);

        for (let rank = 0; rank < n; rank++) {
            rankAtPosition[indices[rank]] = rank;
        }

        // Check whether sorted ranks [l, r]
        // can form one valid deque.
        const isValid = (l, r) => {
            const order = indices.slice(l, r + 1);

            // Process elements in original arrival order
            order.sort((a, b) => a - b);

            let min = l;
            let max = l;

            for (let i = 1; i < order.length; i++) {
                const rank = rankAtPosition[order[i]];

                if (rank < min) {
                    min = rank;
                } else if (rank > max) {
                    max = rank;
                } else {
                    return false;
                }
            }

            return true;
        };

        const dp = new Array(n + 1).fill(Infinity);

        dp[0] = 0;

        for (let i = 1; i <= n; i++) {
            for (let j = 0; j < i; j++) {

                if (isValid(j, i - 1)) {
                    dp[i] = Math.min(
                        dp[i],
                        dp[j] + 1
                    );
                }
            }
        }

        return dp[n];
    }
}
