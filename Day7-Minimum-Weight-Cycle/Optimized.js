
/**
 * @param {number[][][]} adj
 * @return {number}
 */
class Solution {
    findMinCycle(adj) {
        const V = adj.length;

        // Original graph matrix
        const graph = Array.from(
            { length: V },
            () => new Array(V).fill(Infinity)
        );

        // Convert adjacency list into matrix
        for (let u = 0; u < V; u++) {
            for (const [v, w] of adj[u]) {
                graph[u][v] = Math.min(graph[u][v], w);
            }
        }

        // Shortest-distance matrix
        const dist = graph.map(row => [...row]);

        for (let i = 0; i < V; i++) {
            dist[i][i] = 0;
        }

        let minWeight = Infinity;

        for (let k = 0; k < V; k++) {

            // Step 1: Find cycles before relaxation
            for (let i = 0; i < k; i++) {
                for (let j = i + 1; j < k; j++) {

                    const cycleWeight =
                        dist[i][j] +
                        graph[i][k] +
                        graph[k][j];

                    minWeight = Math.min(
                        minWeight,
                        cycleWeight
                    );
                }
            }

            // Step 2: Floyd-Warshall relaxation
            for (let i = 0; i < V; i++) {
                for (let j = 0; j < V; j++) {
                    dist[i][j] = Math.min(
                        dist[i][j],
                        dist[i][k] + dist[k][j]
                    );
                }
            }
        }

        return minWeight;
    }
}
