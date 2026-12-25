
class Solution {
    findNthTerm(n, arr) {
        const MOD = 1000000007n;
        const k = arr.length;

        const modPow = (base, exp) => {
            let result = 1n;

            while (exp > 0n) {
                if (exp & 1n) {
                    result = (result * base) % MOD;
                }

                base = (base * base) % MOD;
                exp >>= 1n;
            }

            return result;
        };

        const dp = arr.map(x => BigInt(x) % MOD);

        let product = 1n;
        let zeroCount = 0;

        // Initial window product
        for (const value of dp) {
            if (value === 0n) {
                zeroCount++;
            } else {
                product = (product * value) % MOD;
            }
        }

        for (let i = k; i <= n; i++) {
            // Calculate current term
            const current = zeroCount > 0 ? 0n : product;

            dp.push(current);

            if (i === n) break;

            // Remove outgoing element
            const outgoing = dp[i - k];

            if (outgoing === 0n) {
                zeroCount--;
            } else {
                const inverse = modPow(
                    outgoing,
                    MOD - 2n
                );

                product = (product * inverse) % MOD;
            }

            // Add newly generated element
            if (current === 0n) {
                zeroCount++;
            } else {
                product = (product * current) % MOD;
            }
        }

        return Number(dp[n]);
    }
}
