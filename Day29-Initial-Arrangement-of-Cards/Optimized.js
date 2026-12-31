
class Solution {
    /**
     * @param {number} n
     * @returns {number[]}
     */
    rotation(n) {
        const bit = new Array(n + 1).fill(0);
        const ans = new Array(n).fill(0);

        // Initialize Fenwick Tree
        for (let i = 1; i <= n; i++) {
            bit[i]++;

            const j = i + (i & -i);

            if (j <= n) {
                bit[j] += bit[i];
            }
        }

        let LOG = 1;

        while (Math.pow(2, LOG) <= n) {
            LOG++;
        }

        let s = n;
        let cur = 0;

        // Assign cards in removal order
        for (let k = 1; k <= n; k++) {

            // Calculate rank of the next card
            const r = (cur + k) % s;

            // Find its original position
            const p = this.kth(r, n, LOG, bit);

            ans[p - 1] = k;

            // Remove this position
            for (let i = p; i <= n; i += i & -i) {
                bit[i]--;
            }

            s--;

            // Update current front rank
            if (s > 0) {
                cur = r % s;
            }
        }

        return ans;
    }

    /**
     * Find (rank + 1)-th available position
     */
    kth(rank, n, LOG, bit) {
        let pos = 0;
        let rem = rank + 1;

        for (let b = LOG; b >= 0; b--) {
            const np = pos + Math.pow(2, b);

            if (np <= n && bit[np] < rem) {
                pos = np;
                rem -= bit[np];
            }
        }

        return pos + 1;
    }
}
