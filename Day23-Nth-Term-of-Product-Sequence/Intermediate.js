
class Solution {
    findNthTerm(n, arr) {
        const MOD = 1000000007;
        const k = arr.length;

        const modPow = (base, exp) => {
            let result = 1;

            while (exp > 0) {
                if (exp % 2 === 1) {
                    result = (result * base) % MOD;
                }

                base = (base * base) % MOD;
                exp = Math.floor(exp / 2);
            }

            return result;
        };

        const dp = arr.map(x => x % MOD);

        let product = 1;

        for (let i = 0; i < k; i++) {
            product = (product * dp[i]) % MOD;
        }

        for (let i = k; i <= n; i++) {
            dp[i] = product;

            if (i < n) {
                product =
                    (product * product) % MOD;

                const inverse = modPow(
                    dp[i - k],
                    MOD - 2
                );

                product = (product * inverse) % MOD;
            }
        }

        return dp[n];
    }
}
