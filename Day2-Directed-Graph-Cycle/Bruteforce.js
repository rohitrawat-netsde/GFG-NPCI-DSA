
class Solution {
    isCyclic(adj) {

        const V = adj.length;

        function dfs(node, path) {

            if (path.has(node)) {
                return true;
            }

            path.add(node);

            for (const neighbor of adj[node]) {

                if (dfs(neighbor, path)) {
                    return true;
                }
            }

            path.delete(node);

            return false;
        }

        for (let i = 0; i < V; i++) {

            if (dfs(i, new Set())) {
                return true;
            }
        }

        return false;
    }
}
