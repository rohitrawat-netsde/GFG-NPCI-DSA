
class Solution {
    nodeLevel(adj, x) {
        const n = adj.length;
        const visited = Array(n).fill(false);

        let answer = -1;

        const dfs = (node, depth) => {
            visited[node] = true;

            if (node === x) {
                answer = depth;
                return;
            }

            for (const neighbor of adj[node]) {
                if (!visited[neighbor]) {
                    dfs(neighbor, depth + 1);
                }
            }
        };

        dfs(0, 0);

        return answer;
    }
}
