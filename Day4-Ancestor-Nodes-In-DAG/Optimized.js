class Solution {
    findAncestors(adj) {
        const n = adj.length;
        const words = Math.ceil(n / 32);
        const ancestors = Array.from({ length: n }, () => new Uint32Array(words));
        const indegree = new Int32Array(n);
        const queue = [];

        for (const neighbors of adj) {
            for (const next of neighbors) {
                indegree[next]++;
            }
        }

        for (let node = 0; node < n; node++) {
            if (indegree[node] === 0) queue.push(node);
        }

        for (let head = 0; head < queue.length; head++) {
            const node = queue[head];

            for (const next of adj[node]) {
                // Copy all ancestors of node to next.
                for (let word = 0; word < words; word++) {
                    ancestors[next][word] |= ancestors[node][word];
                }

                // Mark node itself as an ancestor of next.
                ancestors[next][node >>> 5] |= 1 << (node % 32);

                indegree[next]--;
                if (indegree[next] === 0) queue.push(next);
            }
        }

        return ancestors.map(bits => {
            const list = [];

            for (let id = 0; id < n; id++) {
                if ((bits[id >>> 5] & (1 << (id % 32))) !== 0) {
                    list.push(id);
                }
            }

            return list;
        });
    }
}