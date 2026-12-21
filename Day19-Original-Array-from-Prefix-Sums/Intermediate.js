
class Solution {
    decodeArray(presum) {
        const n = presum.length;
        const arr = [];

        let previousSum = 0;

        for (let i = 0; i < n; i++) {
            const current = presum[i] - previousSum;

            arr.push(current);

            previousSum = presum[i];
        }

        return arr;
    }
}
