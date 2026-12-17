
class Solution {
    isTree(V, edges) {
        const adj = Array.from({ length: V }, () => []);

        // Build adjacency list
        for (let id = 0; id < edges.length; id++) {
            const [u, v] = edges[id];

            adj[u].push([v, id]);
            adj[v].push([u, id]);
        }

        const visited = Array(V).fill(false);
        const queue = [[0, -1]];

        visited[0] = true;

        let front = 0;
        let count = 0;

        while (front < queue.length) {
            const [node, parentEdge] = queue[front++];
            count++;

            for (const [neighbor, edgeId] of adj[node]) {
                // Ignore the edge used to reach this node
                if (edgeId === parentEdge) continue;

                if (visited[neighbor]) {
                    return false;
                }

                visited[neighbor] = true;
                queue.push([neighbor, edgeId]);
            }
        }

        return count === V;
    }
}
