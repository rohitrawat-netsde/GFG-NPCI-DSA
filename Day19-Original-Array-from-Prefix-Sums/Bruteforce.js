
class Solution {
    decodeArray(presum) {
        const n = presum.length;
        const arr = [];

        for (let i = 0; i < n; i++) {
            let previousSum = 0;

            // Calculate sum of previous original elements
            for (let j = 0; j < i; j++) {
                previousSum += arr[j];
            }

            arr.push(presum[i] - previousSum);
        }

        return arr;
    }
}
