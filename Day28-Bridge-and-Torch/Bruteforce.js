
class Solution {
    /**
     * @param {number[]} times
     * @returns {number}
     */
    minTime(times) {
        const n = times.length;
        const fullMask = (1 << n) - 1;
        const memo = new Map();

        // mask represents people on the destination side.
        // torch = 0: starting side
        // torch = 1: destination side
        function dfs(mask, torch) {
            if (mask === fullMask) return 0;

            const key = `${mask},${torch}`;
            if (memo.has(key)) return memo.get(key);

            let ans = Infinity;

            if (torch === 0) {
                // One or two people cross forward.
                for (let i = 0; i < n; i++) {
                    if (mask & (1 << i)) continue;

                    for (let j = i; j < n; j++) {
                        if (j !== i && (mask & (1 << j))) continue;

                        const nextMask =
                            mask | (1 << i) | (1 << j);

                        const cost = Math.max(
                            times[i],
                            times[j]
                        );

                        ans = Math.min(
                            ans,
                            cost + dfs(nextMask, 1)
                        );
                    }
                }
            } else {
                // One or two people return.
                for (let i = 0; i < n; i++) {
                    if (!(mask & (1 << i))) continue;

                    for (let j = i; j < n; j++) {
                        if (j !== i && !(mask & (1 << j))) {
                            continue;
                        }

                        const nextMask =
                            mask & ~(1 << i) & ~(1 << j);

                        const cost = Math.max(
                            times[i],
                            times[j]
                        );

                        ans = Math.min(
                            ans,
                            cost + dfs(nextMask, 0)
                        );
                    }
                }
            }

            memo.set(key, ans);
            return ans;
        }

        return dfs(0, 0);
    }
}
