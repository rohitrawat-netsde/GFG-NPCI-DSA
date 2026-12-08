
/**
 * @param {number[][][]} adj
 * @return {number}
 */
class Solution {
    primMST(adj) {
        const V = adj.length;
        const edges = [];

        // Extract unique undirected edges
        for (let u = 0; u < V; u++) {
            for (const [v, w] of adj[u]) {
                if (u < v) {
                    edges.push([u, v, w]);
                }
            }
        }

        let minWeight = Infinity;

        const isSpanningTree = (selected) => {
            const parent = Array.from(
                { length: V }, (_, i) => i
            );

            const find = (x) => {
                if (parent[x] !== x) {
                    parent[x] = find(parent[x]);
                }
                return parent[x];
            };

            for (const [u, v] of selected) {
                const pu = find(u);
                const pv = find(v);

                // Cycle detected
                if (pu === pv) return false;

                parent[pu] = pv;
            }

            return true;
        };

        const backtrack = (index, selected, weight) => {
            if (selected.length === V - 1) {
                if (isSpanningTree(selected)) {
                    minWeight = Math.min(minWeight, weight);
                }
                return;
            }

            if (index === edges.length) return;

            if (selected.length + edges.length - index < V - 1) {
                return;
            }

            // Include current edge
            selected.push(edges[index]);

            backtrack(
                index + 1,
                selected,
                weight + edges[index][2]
            );

            selected.pop();

            // Exclude current edge
            backtrack(index + 1, selected, weight);
        };

        backtrack(0, [], 0);

        return minWeight;
    }
}
