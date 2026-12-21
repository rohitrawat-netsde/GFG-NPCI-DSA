
class Solution {
    decodeArray(presum) {
        const n = presum.length;
        const arr = new Array(n);

        arr[0] = presum[0];

        for (let i = 1; i < n; i++) {
            arr[i] = presum[i] - presum[i - 1];
        }

        return arr;
    }
}
