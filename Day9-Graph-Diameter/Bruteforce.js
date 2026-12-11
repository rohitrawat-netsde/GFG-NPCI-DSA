class Solution {
    diameter(adj) {

        const V = adj.length;
        let diameter = 0;

        // BFS from every vertex
        for (let start = 0; start < V; start++) {

            const dist = new Array(V).fill(-1);
            const queue = [start];

            let front = 0;
            dist[start] = 0;

            while (front < queue.length) {

                const node = queue[front++];

                for (const neighbor of adj[node]) {

                    if (dist[neighbor] === -1) {

                        dist[neighbor] = dist[node] + 1;

                        diameter = Math.max(
                            diameter,
                            dist[neighbor]
                        );

                        queue.push(neighbor);
                    }
                }
            }
        }

        return diameter;
    }
}