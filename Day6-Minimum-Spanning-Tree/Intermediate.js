
/**
 * @param {number[][][]} adj
 * @return {number}
 */
class Solution {
    primMST(adj) {
        const V = adj.length;

        const key = new Array(V).fill(Infinity);
        const visited = new Array(V).fill(false);

        key[0] = 0;

        let totalWeight = 0;

        for (let i = 0; i < V; i++) {
            let u = -1;

            // Find minimum-weight unvisited vertex
            for (let v = 0; v < V; v++) {
                if (!visited[v] &&
                    (u === -1 || key[v] < key[u])) {
                    u = v;
                }
            }

            // Include vertex in MST
            visited[u] = true;
            totalWeight += key[u];

            // Update neighboring vertices
            for (const [v, weight] of adj[u]) {
                if (!visited[v] && weight < key[v]) {
                    key[v] = weight;
                }
            }
        }

        return totalWeight;
    }
}
