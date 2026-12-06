
class Solution {
    findCheapestCost(V, edges, src, dst, k) {

        const graph = Array.from(
            { length: V },
            () => []
        );

        // Build adjacency list
        for (const [u, v, w] of edges) {
            graph[u].push([v, w]);
        }

        let minCost = Infinity;

        function dfs(node, cost, usedEdges) {

            // Maximum allowed edges exceeded
            if (usedEdges > k + 1) {
                return;
            }

            // Prune expensive paths
            if (cost >= minCost) {
                return;
            }

            // Destination reached
            if (node === dst) {
                minCost = Math.min(minCost, cost);
                return;
            }

            // No more edges allowed
            if (usedEdges === k + 1) {
                return;
            }

            // Explore all possible routes
            for (const [next, weight] of graph[node]) {

                dfs(
                    next,
                    cost + weight,
                    usedEdges + 1
                );
            }
        }

        dfs(src, 0, 0);

        return minCost === Infinity
            ? -1
            : minCost;
    }
}
