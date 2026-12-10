
class Solution {
    shortCycle(adj) {

        const V = adj.length;
        let ans = Infinity;

        for (let start = 0; start < V; start++) {

            const visited = new Array(V).fill(false);
            visited[start] = true;

            function dfs(node, count) {

                for (const neighbor of adj[node]) {

                    // Cycle completed
                    if (neighbor === start && count >= 2) {
                        ans = Math.min(ans, count + 1);
                        continue;
                    }

                    // Explore unvisited vertices
                    if (!visited[neighbor]) {

                        visited[neighbor] = true;

                        dfs(neighbor, count + 1);

                        // Backtracking
                        visited[neighbor] = false;
                    }
                }
            }

            dfs(start, 0);
        }

        return ans === Infinity ? -1 : ans;
    }
}
