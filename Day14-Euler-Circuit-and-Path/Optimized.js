
class Solution {
    isEulerCircuit(adj) {
        const V = adj.length;

        const parent = Array.from(
            { length: V },
            (_, i) => i
        );

        const rank = Array(V).fill(0);

        // Find with path compression
        const find = (x) => {
            if (parent[x] !== x) {
                parent[x] = find(parent[x]);
            }

            return parent[x];
        };

        // Union by rank
        const union = (a, b) => {
            let rootA = find(a);
            let rootB = find(b);

            if (rootA === rootB) return;

            if (rank[rootA] < rank[rootB]) {
                parent[rootA] = rootB;
            } else if (rank[rootA] > rank[rootB]) {
                parent[rootB] = rootA;
            } else {
                parent[rootB] = rootA;
                rank[rootA]++;
            }
        };

        let oddCount = 0;
        let start = -1;

        // Degree counting + DSU union
        for (let i = 0; i < V; i++) {
            if (adj[i].length % 2 !== 0) {
                oddCount++;
            }

            if (adj[i].length > 0 && start === -1) {
                start = i;
            }

            for (const neighbor of adj[i]) {
                union(i, neighbor);
            }
        }

        if (start === -1) return 2;

        // Find the component of first non-isolated vertex
        const root = find(start);

        // Verify connectivity
        for (let i = 0; i < V; i++) {
            if (
                adj[i].length > 0 &&
                find(i) !== root
            ) {
                return 0;
            }
        }

        if (oddCount === 0) return 2;
        if (oddCount === 2) return 1;

        return 0;
    }
}
