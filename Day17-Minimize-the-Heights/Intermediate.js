
class Solution {
    getMinDiff(arr, k) {
        const n = arr.length;

        if (n <= 1) return 0;

        arr.sort((a, b) => a - b);

        // Original difference
        let ans = arr[n - 1] - arr[0];

        for (let i = 1; i < n; i++) {

            // Avoid negative tower height
            if (arr[i] < k) continue;

            const minHeight = Math.min(
                arr[0] + k,
                arr[i] - k
            );

            const maxHeight = Math.max(
                arr[i - 1] + k,
                arr[n - 1] - k
            );

            ans = Math.min(
                ans,
                maxHeight - minHeight
            );
        }

        return ans;
    }
}
