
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

        // Queue state: [node, cost]
        let queue = [[src, 0]];

        let minCost = src === dst ? 0 : Infinity;

        // Each level represents one additional edge
        for (
            let level = 0;
            level <= k && queue.length > 0;
            level++
        ) {

            const nextCosts = Array(V).fill(Infinity);

            for (const [node, cost] of queue) {

                for (const [next, weight] of graph[node]) {

                    const newCost = cost + weight;

                    // Keep cheapest cost at this level
                    if (newCost < nextCosts[next]) {
                        nextCosts[next] = newCost;
                    }
                }
            }

            queue = [];

            // Prepare next BFS level
            for (let node = 0; node < V; node++) {

                if (nextCosts[node] !== Infinity) {

                    queue.push([
                        node,
                        nextCosts[node]
                    ]);
                }
            }

            minCost = Math.min(
                minCost,
                nextCosts[dst]
            );
        }

        return minCost === Infinity
            ? -1
            : minCost;
    }
}
