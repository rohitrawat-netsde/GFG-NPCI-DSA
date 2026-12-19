
class Solution {
    getMinDiff(arr, k) {
        const n = arr.length;
        let ans = Infinity;

        const dfs = (index, minH, maxH) => {
            if (index === n) {
                ans = Math.min(ans, maxH - minH);
                return;
            }

            // Option 1: Increase by k
            const increased = arr[index] + k;

            dfs(
                index + 1,
                Math.min(minH, increased),
                Math.max(maxH, increased)
            );

            // Option 2: Decrease by k
            const decreased = arr[index] - k;

            if (decreased >= 0) {
                dfs(
                    index + 1,
                    Math.min(minH, decreased),
                    Math.max(maxH, decreased)
                );
            }
        };

        dfs(0, Infinity, -Infinity);

        return ans;
    }
}
