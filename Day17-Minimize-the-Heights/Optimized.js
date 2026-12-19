
class Solution {
    getMinDiff(arr, k) {
        const n = arr.length;

        if (n <= 1) return 0;

        arr.sort((a, b) => a - b);

        const prefixMin = Array(n);
        const prefixMax = Array(n);

        const suffixMin = Array(n);
        const suffixMax = Array(n);

        // Prefix: increase every element by k
        for (let i = 0; i < n; i++) {
            const value = arr[i] + k;

            prefixMin[i] = i === 0
                ? value
                : Math.min(prefixMin[i - 1], value);

            prefixMax[i] = i === 0
                ? value
                : Math.max(prefixMax[i - 1], value);
        }

        // Suffix: decrease every element by k
        for (let i = n - 1; i >= 0; i--) {
            const value = arr[i] - k;

            if (value < 0) {
                suffixMin[i] = Infinity;
                suffixMax[i] = -Infinity;
            } else {
                suffixMin[i] = i === n - 1
                    ? value
                    : Math.min(suffixMin[i + 1], value);

                suffixMax[i] = i === n - 1
                    ? value
                    : Math.max(suffixMax[i + 1], value);
            }
        }

        let ans = arr[n - 1] - arr[0];

        // Try every valid split
        for (let i = 1; i < n; i++) {

            if (suffixMin[i] === Infinity) continue;

            const minHeight = Math.min(
                prefixMin[i - 1],
                suffixMin[i]
            );

            const maxHeight = Math.max(
                prefixMax[i - 1],
                suffixMax[i]
            );

            ans = Math.min(ans, maxHeight - minHeight);
        }

        return ans;
    }
}
