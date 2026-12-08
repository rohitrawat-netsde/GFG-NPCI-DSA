
class MinHeap {
    constructor() {
        this.heap = [];
    }

    size() {
        return this.heap.length;
    }

    push(value) {
        this.heap.push(value);

        let i = this.heap.length - 1;

        // Heapify Up
        while (i > 0) {
            const parent = Math.floor((i - 1) / 2);

            if (this.heap[parent][0] <= this.heap[i][0]) {
                break;
            }

            [this.heap[parent], this.heap[i]] =
                [this.heap[i], this.heap[parent]];

            i = parent;
        }
    }

    pop() {
        if (this.heap.length === 0) return null;

        const min = this.heap[0];
        const last = this.heap.pop();

        if (this.heap.length === 0) {
            return min;
        }

        this.heap[0] = last;

        let i = 0;

        // Heapify Down
        while (true) {
            const left = 2 * i + 1;
            const right = 2 * i + 2;
            let smallest = i;

            if (left < this.heap.length &&
                this.heap[left][0] < this.heap[smallest][0]) {
                smallest = left;
            }

            if (right < this.heap.length &&
                this.heap[right][0] < this.heap[smallest][0]) {
                smallest = right;
            }

            if (smallest === i) break;

            [this.heap[i], this.heap[smallest]] =
                [this.heap[smallest], this.heap[i]];

            i = smallest;
        }

        return min;
    }
}

/**
 * @param {number[][][]} adj
 * @return {number}
 */
class Solution {
    primMST(adj) {
        const V = adj.length;
        const visited = new Array(V).fill(false);
        const pq = new MinHeap();

        // [weight, vertex]
        pq.push([0, 0]);

        let totalWeight = 0;
        let count = 0;

        while (pq.size() > 0 && count < V) {
            const [weight, u] = pq.pop();

            // Ignore already included vertices
            if (visited[u]) continue;

            visited[u] = true;

            totalWeight += weight;
            count++;

            // Add edges to unvisited neighbors
            for (const [v, w] of adj[u]) {
                if (!visited[v]) {
                    pq.push([w, v]);
                }
            }
        }

        return totalWeight;
    }
}
