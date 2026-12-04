
class Solution {
    isCyclic(adj) {

        const V = adj.length;
        const state = new Array(V).fill(0);

        function dfs(node) {

            if (state[node] === 1) {
                return true;
            }

            if (state[node] === 2) {
                return false;
            }

            state[node] = 1;

            for (const neighbor of adj[node]) {

                if (dfs(neighbor)) {
                    return true;
                }
            }

            state[node] = 2;

            return false;
        }

        for (let i = 0; i < V; i++) {

            if (state[i] === 0) {

                if (dfs(i)) {
                    return true;
                }
            }
        }

        return false;
    }
}
