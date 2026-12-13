
/**
 * @param {number[][]} adj
 * @returns {number}
 */

class Solution {
    longestCycle(adj) {
        const n = adj.length;

        const state = new Array(n).fill(0);
        const depth = new Array(n).fill(0);

        let ans = -1;

        const dfs = (node, d) => {
            state[node] = 1;
            depth[node] = d;

            const next = adj[node][0];

            if (next !== undefined) {

                if (state[next] === 0) {
                    dfs(next, d + 1);
                }

                else if (state[next] === 1) {
                    const cycleLength =
                        d - depth[next] + 1;

                    ans = Math.max(ans, cycleLength);
                }
            }

            state[node] = 2;
        };

        for (let i = 0; i < n; i++) {
            if (state[i] === 0) {
                dfs(i, 0);
            }
        }

        return ans;
    }
}
