class Solution {
    countSCC(adj) {
        const V = adj.length;

        const reach = Array.from(
            { length: V },
            () => Array(V).fill(false)
        );

        // Calculate reachability
        for (let i = 0; i < V; i++) {
            const visited = Array(V).fill(false);
            const stack = [i];

            visited[i] = true;

            while (stack.length) {
                const node = stack.pop();
                reach[i][node] = true;

                for (const next of adj[node]) {
                    if (!visited[next]) {
                        visited[next] = true;
                        stack.push(next);
                    }
                }
            }
        }

        // Count SCCs
        const assigned = Array(V).fill(false);
        let count = 0;

        for (let i = 0; i < V; i++) {
            if (assigned[i]) continue;

            count++;

            for (let j = 0; j < V; j++) {
                if (!assigned[j] &&
                    reach[i][j] &&
                    reach[j][i]) {
                    assigned[j] = true;
                }
            }
        }

        return count;
    }
}