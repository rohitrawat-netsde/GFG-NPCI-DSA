
class Solution {
    longCommSubstr(s1, s2) {
        let n = s1.length;
        let m = s2.length;

        let dp = Array.from(
            { length: n + 1 },
            () => Array(m + 1).fill(0)
        );

        let maxLen = 0;

        for (let i = 1; i <= n; i++) {
            for (let j = 1; j <= m; j++) {

                if (s1[i - 1] === s2[j - 1]) {
                    dp[i][j] = 1 + dp[i - 1][j - 1];

                    maxLen = Math.max(maxLen, dp[i][j]);
                } else {
                    dp[i][j] = 0;
                }
            }
        }

        return maxLen;
    }
}
