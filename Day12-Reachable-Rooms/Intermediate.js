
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

        // Build original and reversed graphs
        for (const [u, v] of gates) {
            graph[u - 1].push(v - 1);
            reverseGraph[v - 1].push(u - 1);
        }

        // Step 1: Find candidate mother vertex
        const visited = new Array(n).fill(false);

        let candidate = -1;

        for (let i = 0; i < n; i++) {

            if (!visited[i]) {

                const stack = [i];
                visited[i] = true;

                while (stack.length > 0) {

                    const node = stack.pop();

                    for (const next of reverseGraph[node]) {

                        if (!visited[next]) {
                            visited[next] = true;
                            stack.push(next);
                        }
                    }
                }

                candidate = i;
            }
        }

        // Step 2: Verify candidate reaches all vertices
        const check = new Array(n).fill(false);
        const stack = [candidate];

        check[candidate] = true;

        let count = 0;

        while (stack.length > 0) {

            const node = stack.pop();
            count++;

            for (const next of reverseGraph[node]) {

                if (!check[next]) {
                    check[next] = true;
                    stack.push(next);
                }
            }
        }

        if (count !== n) {
            return 0;
        }

        // Step 3: Count vertices in candidate's
        // SCC using original graph
        const seen = new Array(n).fill(false);
        const dfsStack = [candidate];

        seen[candidate] = true;

        let answer = 0;

        while (dfsStack.length > 0) {

            const node = dfsStack.pop();
            answer++;

            for (const next of graph[node]) {

                if (!seen[next]) {
                    seen[next] = true;
                    dfsStack.push(next);
                }
            }
        }

        return answer;
    }
}
