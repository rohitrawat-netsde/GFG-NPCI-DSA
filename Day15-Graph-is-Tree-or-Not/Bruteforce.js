
class Solution {
    isTree(V, edges) {
        const adj = Array.from({ length: V }, () => []);

        // Build adjacency list with edge IDs
        for (let id = 0; id < edges.length; id++) {
            const [u, v] = edges[id];

            adj[u].push([v, id]);
            adj[v].push([u, id]);
        }

        const visited = Array(V).fill(false);
        let hasCycle = false;
        let count = 0;

        const dfs = (node, parentEdge) => {
            visited[node] = true;
            count++;

            for (const [neighbor, edgeId] of adj[node]) {
                if (edgeId === parentEdge) continue;

                if (visited[neighbor]) {
                    hasCycle = true;
                } else {
                    dfs(neighbor, edgeId);
                }
            }
        };

        dfs(0, -1);

        return !hasCycle && count === V;
    }
}
