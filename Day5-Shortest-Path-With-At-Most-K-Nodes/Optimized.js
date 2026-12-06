
class Solution {

    findCheapestCost(V, edges, src, dst, k) {

        let dist = Array(V).fill(Infinity);

        // Distance from source to itself
        dist[src] = 0;

        // At most k + 1 edges
        for (let i = 0; i <= k; i++) {

            // Copy previous distances
            const temp = [...dist];

            // Relax all edges
            for (const [u, v, w] of edges) {

                if (
                    dist[u] !== Infinity &&
                    dist[u] + w < temp[v]
                ) {

                    temp[v] = dist[u] + w;
                }
            }

            // Update distances after each round
            dist = temp;
        }

        return dist[dst] === Infinity
            ? -1
            : dist[dst];
    }
}
