
class Solution {
    findNthTerm(n, arr) {
        const MOD = 1000000007;
        const k = arr.length;

        const dp = arr.map(x => x % MOD);

        for (let i = k; i <= n; i++) {
            let product = 1;

            for (let j = i - k; j < i; j++) {
                product = (product * dp[j]) % MOD;
            }

            dp[i] = product;
        }

        return dp[n];
    }
}
