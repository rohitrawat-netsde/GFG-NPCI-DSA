
/**
 * @param {number[][][]} adj
 * @return {number}
 */
class Solution {
    findMinCycle(adj) {
        const V = adj.length;
        const visited = new Array(V).fill(false);

        let minWeight = Infinity;

        const dfs = (start, u, weight, count) => {
            visited[u] = true;

            for (const [v, w] of adj[u]) {

                // Valid cycle found
                if (v === start && count >= 3) {
                    minWeight = Math.min(
                        minWeight,
                        weight + w
                    );
                }

                // Explore unvisited vertices
                else if (!visited[v] &&
                         v > start &&
                         weight + w < minWeight) {

                    dfs(
                        start,
                        v,
                        weight + w,
                        count + 1
                    );
                }
            }

            // Backtracking
            visited[u] = false;
        };

        // Start DFS from every vertex
        for (let i = 0; i < V; i++) {
            dfs(i, i, 0, 1);
        }

        return minWeight;
    }
}
