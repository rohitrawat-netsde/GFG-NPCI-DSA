
class Solution {
    diameter(adj) {

        const V = adj.length;

        // BFS helper function
        function bfs(start) {

            const dist = new Array(V).fill(-1);
            const queue = [start];

            let front = 0;
            let farthest = start;

            dist[start] = 0;

            while (front < queue.length) {

                const node = queue[front++];

                for (const neighbor of adj[node]) {

                    if (dist[neighbor] === -1) {

                        dist[neighbor] = dist[node] + 1;

                        if (dist[neighbor] > dist[farthest]) {
                            farthest = neighbor;
                        }

                        queue.push(neighbor);
                    }
                }
            }

            return {
                node: farthest,
                distance: dist[farthest]
            };
        }

        // First BFS: Find one diameter endpoint
        const first = bfs(0);

        // Second BFS: Find diameter
        const second = bfs(first.node);

        return second.distance;
    }
}
