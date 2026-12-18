class Solution {

    // Insert into Min Heap
    push(heap, item) {
        heap.push(item);

        let i = heap.length - 1;

        while (i > 0) {
            let p = Math.floor((i - 1) / 2);

            if (heap[p][0] <= heap[i][0]) break;

            [heap[p], heap[i]] = [heap[i], heap[p]];
            i = p;
        }
    }

    // Remove minimum element
    pop(heap) {
        const result = heap[0];
        const last = heap.pop();

        if (heap.length > 0) {
            heap[0] = last;
            let i = 0;

            while (true) {
                let smallest = i;
                let l = 2 * i + 1;
                let r = 2 * i + 2;

                if (
                    l < heap.length &&
                    heap[l][0] < heap[smallest][0]
                ) {
                    smallest = l;
                }

                if (
                    r < heap.length &&
                    heap[r][0] < heap[smallest][0]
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
    }

    // Dijkstra's Algorithm
    dijkstra(adj, src) {
        const V = adj.length;
        const dist = Array(V + 1).fill(Infinity);
        const heap = [];

        dist[src] = 0;
        this.push(heap, [0, src]);

        while (heap.length > 0) {
            const [d, u] = this.pop(heap);

            if (d !== dist[u]) continue;

            for (const [v, w] of adj[u - 1]) {
                const newDist = d + w;

                if (newDist < dist[v]) {
                    dist[v] = newDist;
                    this.push(heap, [newDist, v]);
                }
            }
        }

        return dist;
    }

    shortestPath(adj, src, dest) {
        // Step 1: Source to all vertices
        const distSrc = this.dijkstra(adj, src);

        // No path exists
        if (distSrc[dest] === Infinity) {
            return [-1];
        }

        // Step 2: Destination to all vertices
        const distDest = this.dijkstra(adj, dest);

        const shortestDistance = distSrc[dest];

        // Step 3: Greedy path reconstruction
        const path = [src];
        let current = src;

        while (current !== dest) {
            let nextNode = Infinity;

            for (const [v, w] of adj[current - 1]) {

                const validPrefix =
                    distSrc[current] + w === distSrc[v];

                const validShortestPath =
                    distSrc[current] + w + distDest[v]
                    === shortestDistance;

                if (validPrefix && validShortestPath) {
                    nextNode = Math.min(nextNode, v);
                }
            }

            if (nextNode === Infinity) {
                return [-1];
            }

            path.push(nextNode);
            current = nextNode;
        }

        return path;
    }
}