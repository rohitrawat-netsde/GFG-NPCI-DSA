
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

        // Original position of each sorted rank
        const pos = indices;

        // Check whether ranks [l, r] form a valid deque
        const isValid = (l, r) => {
            const order = pos.slice(l, r + 1);
            order.sort((a, b) => a - b);

            let min = l;
            let max = l;

            for (let i = 1; i < order.length; i++) {
                const rank = indices.indexOf(order[i]);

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

        const dfs = (start) => {
            if (start === n) return 0;

            let ans = n;

            for (let end = start; end < n; end++) {
                if (isValid(start, end)) {
                    ans = Math.min(
                        ans,
                        1 + dfs(end + 1)
                    );
                }
            }

            return ans;
        };

        return dfs(0);
    }
}
