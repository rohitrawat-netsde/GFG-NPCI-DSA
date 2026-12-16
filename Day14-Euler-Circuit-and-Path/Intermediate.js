
class Solution {
    isEulerCircuit(adj) {
        const V = adj.length;
        const visited = Array(V).fill(false);

        let oddCount = 0;
        let start = -1;

        // Count odd-degree vertices
        for (let i = 0; i < V; i++) {
            const degree = adj[i].length;

            if (degree % 2 !== 0) {
                oddCount++;
            }

            if (degree > 0 && start === -1) {
                start = i;
            }
        }

        if (start === -1) return 2;

        // BFS
        const queue = [start];
        let front = 0;

        visited[start] = true;

        while (front < queue.length) {
            const node = queue[front++];

            for (const neighbor of adj[node]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.push(neighbor);
                }
            }
        }

        // Check connectivity
        for (let i = 0; i < V; i++) {
            if (adj[i].length > 0 && !visited[i]) {
                return 0;
            }
        }

        if (oddCount === 0) return 2;
        if (oddCount === 2) return 1;

        return 0;
    }
}
