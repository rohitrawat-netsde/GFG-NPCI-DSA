
/**
 * @param {number[][]} adj
 * @returns {number[]}
 */

class Solution {
    minHeightRoot(adj) {
        const V = adj.length;

        let minHeight = Infinity;
        let result = [];

        // Try every node as root
        for (let start = 0; start < V; start++) {
            const visited = new Array(V).fill(false);
            const queue = [start];

            let front = 0;
            let height = -1;

            visited[start] = true;

            // BFS traversal
            while (front < queue.length) {
                const size = queue.length - front;
                height++;

                // Process current level
                for (let i = 0; i < size; i++) {
                    const node = queue[front++];

                    for (const neighbor of adj[node]) {
                        if (!visited[neighbor]) {
                            visited[neighbor] = true;
                            queue.push(neighbor);
                        }
                    }
                }
            }

            // Update minimum height roots
            if (height < minHeight) {
                minHeight = height;
                result = [start];
            } else if (height === minHeight) {
                result.push(start);
            }
        }

        return result;
    }
}
