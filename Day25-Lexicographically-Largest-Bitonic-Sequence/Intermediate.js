
class Solution {
    bitonicArray(n, l, r) {
        let range = r - l;
        let peak = -1;

        // Find the smallest valid peak position
        for (let p = 1; p <= n - 2; p++) {

            let increasing = p;
            let decreasing = n - 1 - p;

            if (increasing <= range &&
                decreasing <= range) {

                peak = p;
                break;
            }
        }

        if (peak === -1) {
            return [-1];
        }

        let ans = [];

        // Build increasing part
        for (let i = 0; i <= peak; i++) {
            ans.push(r - peak + i);
        }

        // Build decreasing part
        for (let i = 1; i <= n - 1 - peak; i++) {
            ans.push(r - i);
        }

        return ans;
    }
}
