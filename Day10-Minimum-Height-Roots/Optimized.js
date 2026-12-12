
/**
 * @param {number[][]} adj
 * @returns {number[]}
 */

class Solution {
    minHeightRoot(adj) {
        const V = adj.length;

        // Edge case: Single node
        if (V === 1) return [0];

        const degree = new Array(V).fill(0);
        const queue = [];

        // Step 1: Calculate degree and collect leaves
        for (let i = 0; i < V; i++) {
            degree[i] = adj[i].length;

            if (degree[i] === 1) {
                queue.push(i);
            }
        }

        let remaining = V;
        let front = 0;

        // Step 2: Remove leaves layer by layer
        while (remaining > 2) {
            const size = queue.length - front;

            remaining -= size;

            // Process only current layer
            for (let i = 0; i < size; i++) {
                const leaf = queue[front++];

                for (const neighbor of adj[leaf]) {
                    degree[neighbor]--;

                    // New leaf discovered
                    if (degree[neighbor] === 1) {
                        queue.push(neighbor);
                    }
                }
            }
        }

        // Step 3: Remaining nodes are tree centers
        return queue.slice(front);
    }
}
