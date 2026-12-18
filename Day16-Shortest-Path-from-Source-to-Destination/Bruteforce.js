class Solution {
    shortestPath(adj, src, dest) {
        const V = adj.length;
        const visited = Array(V + 1).fill(false);

        let minDistance = Infinity;
        let bestPath = [];

        const isLexicographicallySmaller = (a, b) => {
            if (b.length === 0) return true;

            for (let i = 0; i < Math.min(a.length, b.length); i++) {
                if (a[i] !== b[i]) return a[i] < b[i];
            }

            return a.length < b.length;
        };

        const dfs = (u, distance, path) => {
            if (u === dest) {
                if (
                    distance < minDistance ||
                    (distance === minDistance &&
                     isLexicographicallySmaller(path, bestPath))
                ) {
                    minDistance = distance;
                    bestPath = [...path];
                }
                return;
            }

            for (const [v, w] of adj[u - 1]) {
                if (!visited[v]) {
                    visited[v] = true;
                    path.push(v);

                    dfs(v, distance + w, path);

                    path.pop();
                    visited[v] = false;
                }
            }
        };

        visited[src] = true;
        dfs(src, 0, [src]);

        return bestPath.length ? bestPath : [-1];
    }
}