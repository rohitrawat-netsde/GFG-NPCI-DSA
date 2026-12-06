class Solution {
    findAncestors(adj) {
        const n = adj.length;
        const result = Array.from({ length: n }, () => []);
        const seenFrom = new Int32Array(n).fill(-1);

        for (let source = 0; source < n; source++) {
            const stack = [source];
            seenFrom[source] = source;

            while (stack.length > 0) {
                const node = stack.pop();

                for (const next of adj[node]) {
                    if (seenFrom[next] === source) continue;

                    seenFrom[next] = source;
                    result[next].push(source);
                    stack.push(next);
                }
            }
        }

        return result;
    }
}