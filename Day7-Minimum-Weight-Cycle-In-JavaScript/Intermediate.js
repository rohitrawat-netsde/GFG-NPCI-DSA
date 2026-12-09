
/**
 * @param {number[][][]} adj
 * @return {number}
 */
class Solution {
    findMinCycle(adj) {
        const V = adj.length;
        let minWeight = Infinity;

        const dijkstra = (src, dest) => {
            const dist = new Array(V).fill(Infinity);
            const visited = new Array(V).fill(false);

            dist[src] = 0;

            for (let i = 0; i < V; i++) {
                let u = -1;

                // Find minimum-distance vertex
                for (let v = 0; v < V; v++) {
                    if (!visited[v] &&
                        (u === -1 || dist[v] < dist[u])) {
                        u = v;
                    }
                }

                if (u === -1 || dist[u] === Infinity) {
                    break;
                }

                if (u === dest) return dist[u];

                visited[u] = true;

                for (const [v, w] of adj[u]) {

                    // Ignore the removed edge
                    if (
                        (u === src && v === dest) ||
                        (u === dest && v === src)
                    ) {
                        continue;
                    }

                    // Relax the edge
                    if (dist[u] + w < dist[v]) {
                        dist[v] = dist[u] + w;
                    }
                }
            }

            return dist[dest];
        };

        // Process every unique undirected edge
        for (let u = 0; u < V; u++) {
            for (const [v, w] of adj[u]) {
                if (u < v) {
                    const distance = dijkstra(u, v);

                    minWeight = Math.min(
                        minWeight,
                        distance + w
                    );
                }
            }
        }

        return minWeight;
    }
}
