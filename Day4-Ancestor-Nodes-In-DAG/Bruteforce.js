class Solution {
    findAncestors(adj) {
        const n = adj.length;
        const result = Array.from({ length: n }, () => []);

        function canReach(source, target) {
            const visited = new Set([source]);
            const stack = [source];

            while (stack.length > 0) {
                const node = stack.pop();

                for (const next of adj[node]) {
                    if (next === target) return true;
                    if (visited.has(next)) continue;

                    visited.add(next);
                    stack.push(next);
                }
            }

            return false;
        }

        for (let source = 0; source < n; source++) {
            for (let target = 0; target < n; target++) {
                if (source !== target && canReach(source, target)) {
                    result[target].push(source);
                }
            }
        }

        return result;
    }
}