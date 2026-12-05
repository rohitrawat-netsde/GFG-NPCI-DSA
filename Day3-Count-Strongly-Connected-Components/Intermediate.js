class Solution {
    countSCC(adj) {
        const V = adj.length;

        const reverse = Array.from(
            { length: V },
            () => []
        );

        // Build reversed graph
        for (let u = 0; u < V; u++) {
            for (const v of adj[u]) {
                reverse[v].push(u);
            }
        }

        function getReachable(start, graph) {
            const visited = Array(V).fill(false);
            const stack = [start];
            const result = [];

            visited[start] = true;

            while (stack.length) {
                const node = stack.pop();
                result.push(node);

                for (const next of graph[node]) {
                    if (!visited[next]) {
                        visited[next] = true;
                        stack.push(next);
                    }
                }
            }

            return result;
        }

        const assigned = Array(V).fill(false);
        let count = 0;

        for (let i = 0; i < V; i++) {
            if (assigned[i]) continue;

            const forward = getReachable(i, adj);
            const backward = getReachable(i, reverse);

            const backwardSet = new Set(backward);

            count++;

            for (const node of forward) {
                if (backwardSet.has(node)) {
                    assigned[node] = true;
                }
            }
        }

        return count;
    }
}