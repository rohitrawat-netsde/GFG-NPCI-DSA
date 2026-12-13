
/**
 * @param {number[][]} adj
 * @returns {number}
 */

class Solution {
    longestCycle(adj) {
        const n = adj.length;

        const visited = new Array(n).fill(false);
        const visitTime = new Array(n).fill(0);

        let timer = 1;
        let ans = -1;

        for (let i = 0; i < n; i++) {

            if (visited[i]) continue;

            let node = i;
            const startTime = timer;

            while (
                node !== undefined &&
                !visited[node]
            ) {
                visited[node] = true;
                visitTime[node] = timer++;

                node = adj[node][0];
            }

            // Check if the node belongs
            // to the current traversal.
            if (
                node !== undefined &&
                visitTime[node] >= startTime
            ) {
                const cycleLength =
                    timer - visitTime[node];

                ans = Math.max(ans, cycleLength);
            }
        }

        return ans;
    }
}
