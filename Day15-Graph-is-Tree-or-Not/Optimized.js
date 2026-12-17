
class Solution {
    isTree(V, edges) {
        const parent = Array.from(
            { length: V },
            (_, i) => i
        );

        const rank = Array(V).fill(0);

        const find = (x) => {
            if (parent[x] !== x) {
                parent[x] = find(parent[x]);
            }

            return parent[x];
        };

        const union = (a, b) => {
            let rootA = find(a);
            let rootB = find(b);

            // Same component means cycle
            if (rootA === rootB) {
                return false;
            }

            // Union by rank
            if (rank[rootA] < rank[rootB]) {
                parent[rootA] = rootB;
            } else if (rank[rootA] > rank[rootB]) {
                parent[rootB] = rootA;
            } else {
                parent[rootB] = rootA;
                rank[rootA]++;
            }

            return true;
        };

        // Process every edge
        for (const [u, v] of edges) {
            if (!union(u, v)) {
                return false;
            }
        }

        // A tree with V vertices must have V - 1 edges
        return edges.length === V - 1;
    }
}
