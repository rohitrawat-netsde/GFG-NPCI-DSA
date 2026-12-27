
class Solution {
    bitonicArray(n, l, r) {
        let best = null;
        let range = r - l;

        // Try every possible peak position
        for (let p = 1; p <= n - 2; p++) {

            // Check whether both sides fit
            if (p > range || n - 1 - p > range) {
                continue;
            }

            let arr = [];

            // Increasing part
            for (let i = 0; i <= p; i++) {
                arr.push(r - p + i);
            }

            // Decreasing part
            for (let i = 1; i <= n - 1 - p; i++) {
                arr.push(r - i);
            }

            // Compare lexicographically
            if (best === null) {
                best = arr;
            } else {
                for (let i = 0; i < n; i++) {
                    if (arr[i] > best[i]) {
                        best = arr;
                        break;
                    }

                    if (arr[i] < best[i]) {
                        break;
                    }
                }
            }
        }

        return best === null ? [-1] : best;
    }
}
