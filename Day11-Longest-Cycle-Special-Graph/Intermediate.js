
/**
 * @param {number[][]} adj
 * @returns {number}
 */

class Solution {
    longestCycle(adj) {
        const n = adj.length;

        const visited = new Array(n).fill(false);

        let ans = -1;

        for (let i = 0; i < n; i++) {

            if (visited[i]) continue;

            const path = [];
            const position = new Map();

            let node = i;

            while (
                node !== undefined &&
                !visited[node]
            ) {
                visited[node] = true;

                position.set(node, path.length);
                path.push(node);

                node = adj[node][0];
            }

            // Check whether the repeated node
            // belongs to the current path.
            if (
                node !== undefined &&
                position.has(node)
            ) {
                const cycleLength =
                    path.length - position.get(node);

                ans = Math.max(ans, cycleLength);
            }
        }

        return ans;
    }
}
