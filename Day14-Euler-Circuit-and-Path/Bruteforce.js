
class Solution {
    isEulerCircuit(adj) {
        const V = adj.length;
        const visited = Array(V).fill(false);

        let oddCount = 0;
        let start = -1;

        // Count odd-degree vertices
        for (let i = 0; i < V; i++) {
            if (adj[i].length % 2 !== 0) {
                oddCount++;
            }

            if (adj[i].length > 0 && start === -1) {
                start = i;
            }
        }

        // No edges
        if (start === -1) return 2;

        // DFS
        const dfs = (node) => {
            visited[node] = true;

            for (const neighbor of adj[node]) {
                if (!visited[neighbor]) {
                    dfs(neighbor);
                }
            }
        };

        dfs(start);

        // Check connectivity
        for (let i = 0; i < V; i++) {
            if (adj[i].length > 0 && !visited[i]) {
                return 0;
            }
        }

        if (oddCount === 0) return 2;
        if (oddCount === 2) return 1;

        return 0;
    }
}
