
class Solution {
    shortCycle(adj) {

        const V = adj.length;
        let ans = Infinity;

        for (let start = 0; start < V; start++) {

            const dist = new Array(V).fill(-1);
            const parent = new Array(V).fill(-1);

            const queue = [start];
            let front = 0;

            dist[start] = 0;

            while (front < queue.length) {

                const node = queue[front++];

                for (const neighbor of adj[node]) {

                    if (dist[neighbor] === -1) {

                        dist[neighbor] = dist[node] + 1;
                        parent[neighbor] = node;

                        queue.push(neighbor);

                    } else if (parent[node] !== neighbor) {

                        const cycleLength =
                            dist[node] + dist[neighbor] + 1;

                        ans = Math.min(ans, cycleLength);

                        // Minimum possible cycle length
                        if (ans === 3) {
                            return 3;
                        }
                    }
                }
            }
        }

        return ans === Infinity ? -1 : ans;
    }
}
