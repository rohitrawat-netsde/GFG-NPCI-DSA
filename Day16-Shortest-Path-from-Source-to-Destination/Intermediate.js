class Solution {
    shortestPath(adj, src, dest) {
        const V = adj.length;

        const comparePath = (a, b) => {
            for (let i = 0; i < Math.min(a.length, b.length); i++) {
                if (a[i] !== b[i]) return a[i] - b[i];
            }
            return a.length - b.length;
        };

        const compare = (a, b) => {
            if (a[0] !== b[0]) return a[0] - b[0];
            return comparePath(a[2], b[2]);
        };

        // Min Heap
        const heap = [];

        const push = (item) => {
            heap.push(item);
            let i = heap.length - 1;

            while (i > 0) {
                const p = Math.floor((i - 1) / 2);

                if (compare(heap[p], heap[i]) <= 0) break;

                [heap[p], heap[i]] = [heap[i], heap[p]];
                i = p;
            }
        };

        const pop = () => {
            const result = heap[0];
            const last = heap.pop();

            if (heap.length > 0) {
                heap[0] = last;
                let i = 0;

                while (true) {
                    let smallest = i;
                    const l = 2 * i + 1;
                    const r = 2 * i + 2;

                    if (
                        l < heap.length &&
                        compare(heap[l], heap[smallest]) < 0
                    ) {
                        smallest = l;
                    }

                    if (
                        r < heap.length &&
                        compare(heap[r], heap[smallest]) < 0
                    ) {
                        smallest = r;
                    }

                    if (smallest === i) break;

                    [heap[i], heap[smallest]] =
                        [heap[smallest], heap[i]];

                    i = smallest;
                }
            }

            return result;
        };

        const dist = Array(V + 1).fill(Infinity);
        const bestPath = Array(V + 1).fill(null);

        dist[src] = 0;
        bestPath[src] = [src];

        push([0, src, [src]]);

        while (heap.length > 0) {
            const [d, u, path] = pop();

            // Ignore outdated states
            if (
                d !== dist[u] ||
                comparePath(path, bestPath[u]) !== 0
            ) {
                continue;
            }

            if (u === dest) return path;

            for (const [v, w] of adj[u - 1]) {
                const newDist = d + w;
                const newPath = [...path, v];

                if (
                    newDist < dist[v] ||
                    (
                        newDist === dist[v] &&
                        (
                            bestPath[v] === null ||
                            comparePath(newPath, bestPath[v]) < 0
                        )
                    )
                ) {
                    dist[v] = newDist;
                    bestPath[v] = newPath;

                    push([newDist, v, newPath]);
                }
            }
        }

        return [-1];
    }
}