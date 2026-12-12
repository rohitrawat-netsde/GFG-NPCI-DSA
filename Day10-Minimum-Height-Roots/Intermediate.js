
/**
 * @param {number[][]} adj
 * @returns {number[]}
 */

class Solution {
    minHeightRoot(adj) {
        const V = adj.length;

        function bfs(start) {
            const visited = new Array(V).fill(false);
            const parent = new Array(V).fill(-1);

            const queue = [start];
            let front = 0;
            let farthest = start;

            visited[start] = true;

            while (front < queue.length) {
                const node = queue[front++];

                farthest = node;

                for (const neighbor of adj[node]) {
                    if (!visited[neighbor]) {
                        visited[neighbor] = true;
                        parent[neighbor] = node;
                        queue.push(neighbor);
                    }
                }
            }

            return { farthest, parent };
        }

        // First BFS: Find one endpoint of diameter
        const first = bfs(0);
        const A = first.farthest;

        // Second BFS: Find other endpoint
        const second = bfs(A);
        const B = second.farthest;

        // Reconstruct diameter path from B to A
        const path = [];

        let node = B;

        while (node !== -1) {
            path.push(node);

            if (node === A) break;

            node = second.parent[node];
        }

        // Find middle node(s)
        const mid = Math.floor(path.length / 2);

        if (path.length % 2 === 1) {
            return [path[mid]];
        }

        return [path[mid - 1], path[mid]];
    }
}
