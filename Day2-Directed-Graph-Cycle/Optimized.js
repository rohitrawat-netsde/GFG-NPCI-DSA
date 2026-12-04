
class Solution {
    isCyclic(adj) {

        const V = adj.length;
        const indegree = new Array(V).fill(0);

        // Calculate indegree
        for (let u = 0; u < V; u++) {

            for (const v of adj[u]) {
                indegree[v]++;
            }
        }

        // Add vertices with indegree 0
        const queue = [];

        for (let i = 0; i < V; i++) {

            if (indegree[i] === 0) {
                queue.push(i);
            }
        }

        let front = 0;
        let processed = 0;

        // BFS
        while (front < queue.length) {

            const node = queue[front++];

            processed++;

            for (const neighbor of adj[node]) {

                indegree[neighbor]--;

                if (indegree[neighbor] === 0) {
                    queue.push(neighbor);
                }
            }
        }

        return processed !== V;
    }
}
