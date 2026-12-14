
/**
 * @param {number} n
 * @param {number[][]} gates
 * @return {number}
 */

class Solution {
    reachableRooms(n, gates) {

        const graph = Array.from(
            { length: n },
            () => []
        );

        const reverseGraph = Array.from(
            { length: n },
            () => []
        );

        // Step 1: Build graphs
        for (const [u, v] of gates) {
            graph[u - 1].push(v - 1);
            reverseGraph[v - 1].push(u - 1);
        }

        // Step 2: First DFS - Finishing Order
        const visited = new Array(n).fill(false);
        const nextIndex = new Array(n).fill(0);
        const order = [];

        for (let i = 0; i < n; i++) {

            if (visited[i]) continue;

            const stack = [i];
            visited[i] = true;

            while (stack.length > 0) {

                const node = stack[stack.length - 1];

                if (nextIndex[node] < graph[node].length) {

                    const next = graph[node][nextIndex[node]++];

                    if (!visited[next]) {
                        visited[next] = true;
                        stack.push(next);
                    }

                } else {

                    order.push(stack.pop());
                }
            }
        }

        // Step 3: Second DFS - Identify SCCs
        const component = new Array(n).fill(-1);
        const componentSize = [];

        let componentCount = 0;

        for (let i = n - 1; i >= 0; i--) {

            const start = order[i];

            if (component[start] !== -1) continue;

            let size = 0;

            const stack = [start];
            component[start] = componentCount;

            while (stack.length > 0) {

                const node = stack.pop();
                size++;

                for (const next of reverseGraph[node]) {

                    if (component[next] === -1) {

                        component[next] = componentCount;
                        stack.push(next);
                    }
                }
            }

            componentSize.push(size);
            componentCount++;
        }

        // Step 4: Find outgoing edges between SCCs
        const hasOutgoing = new Array(
            componentCount
        ).fill(false);

        for (const [u, v] of gates) {

            const from = component[u - 1];
            const to = component[v - 1];

            if (from !== to) {
                hasOutgoing[from] = true;
            }
        }

        // Step 5: Find unique sink SCC
        let sinkCount = 0;
        let answer = 0;

        for (let i = 0; i < componentCount; i++) {

            if (!hasOutgoing[i]) {

                sinkCount++;
                answer = componentSize[i];
            }
        }

        return sinkCount === 1 ? answer : 0;
    }
}
