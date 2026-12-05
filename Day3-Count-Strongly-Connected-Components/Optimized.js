class Solution {
    countSCC(adj) {
        const V = adj.length;
        const visited = Array(V).fill(false);
        const order = [];

        // Step 1: First DFS
        for (let i = 0; i < V; i++) {
            if (visited[i]) continue;

            const stack = [[i, 0]];
            visited[i] = true;

            while (stack.length) {
                const top = stack[stack.length - 1];
                const node = top[0];
                const index = top[1];

                if (index < adj[node].length) {
                    const next = adj[node][index];
                    top[1]++;

                    if (!visited[next]) {
                        visited[next] = true;
                        stack.push([next, 0]);
                    }
                } else {
                    order.push(node);
                    stack.pop();
                }
            }
        }

        // Step 2: Reverse graph
        const reverse = Array.from(
            { length: V },
            () => []
        );

        for (let u = 0; u < V; u++) {
            for (const v of adj[u]) {
                reverse[v].push(u);
            }
        }

        // Step 3: Second DFS
        visited.fill(false);

        let count = 0;

        for (let i = order.length - 1; i >= 0; i--) {
            const node = order[i];

            if (visited[node]) continue;

            count++;

            const stack = [node];
            visited[node] = true;

            while (stack.length) {
                const current = stack.pop();

                for (const next of reverse[current]) {
                    if (!visited[next]) {
                        visited[next] = true;
                        stack.push(next);
                    }
                }
            }
        }

        return count;
    }
}