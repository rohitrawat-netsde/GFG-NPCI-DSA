
class Solution {
    nodeLevel(adj, x) {
        const n = adj.length;
        const visited = Array(n).fill(false);
        const queue = [0];

        visited[0] = true;

        let front = 0;
        let level = 0;

        while (front < queue.length) {
            const size = queue.length - front;

            for (let i = 0; i < size; i++) {
                const node = queue[front++];

                if (node === x) return level;

                for (const neighbor of adj[node]) {
                    if (!visited[neighbor]) {
                        visited[neighbor] = true;
                        queue.push(neighbor);
                    }
                }
            }

            level++;
        }

        return -1;
    }
}
