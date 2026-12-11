
class Solution {
    diameter(adj) {

        const V = adj.length;

        const parent = new Array(V).fill(-1);
        const order = [];

        const stack = [0];
        parent[0] = 0;

        // Build traversal order
        while (stack.length > 0) {

            const node = stack.pop();

            order.push(node);

            for (const neighbor of adj[node]) {

                if (parent[neighbor] === -1) {

                    parent[neighbor] = node;
                    stack.push(neighbor);
                }
            }
        }

        // Height of each node
        const height = new Array(V).fill(0);

        let diameter = 0;

        // Process children before parents
        for (let i = order.length - 1; i >= 0; i--) {

            const node = order[i];

            let longest1 = 0;
            let longest2 = 0;

            for (const neighbor of adj[node]) {

                if (parent[neighbor] === node) {

                    const path = height[neighbor] + 1;

                    if (path > longest1) {

                        longest2 = longest1;
                        longest1 = path;

                    } else if (path > longest2) {

                        longest2 = path;
                    }
                }
            }

            height[node] = longest1;

            diameter = Math.max(
                diameter,
                longest1 + longest2
            );
        }

        return diameter;
    }
}
