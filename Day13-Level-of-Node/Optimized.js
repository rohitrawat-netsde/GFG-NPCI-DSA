
class Solution {
    nodeLevel(adj, x) {
        const n = adj.length;
        const visited = Array(n).fill(false);

        const stack = [[0, 0]];
        visited[0] = true;

        while (stack.length > 0) {
            const [node, depth] = stack.pop();

            if (node === x) {
                return depth;
            }

            for (const neighbor of adj[node]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    stack.push([neighbor, depth + 1]);
                }
            }
        }

        return -1;
    }
}
