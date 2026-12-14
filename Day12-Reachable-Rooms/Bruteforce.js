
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

        // Build reversed graph
        for (const [u, v] of gates) {
            graph[v - 1].push(u - 1);
        }

        let answer = 0;

        // Run DFS from every room
        for (let i = 0; i < n; i++) {

            const visited = new Array(n).fill(false);
            const stack = [i];

            visited[i] = true;

            let count = 0;

            while (stack.length > 0) {

                const node = stack.pop();
                count++;

                for (const next of graph[node]) {

                    if (!visited[next]) {
                        visited[next] = true;
                        stack.push(next);
                    }
                }
            }

            // All original rooms can reach this room
            if (count === n) {
                answer++;
            }
        }

        return answer;
    }
}
