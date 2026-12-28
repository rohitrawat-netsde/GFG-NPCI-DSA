
class Solution {
    subarrayRanges(arr) {
        let n = arr.length;

        let sumMax = 0;
        let sumMin = 0;

        for (let i = 0; i < n; i++) {
            let max = arr[i];
            let min = arr[i];

            for (let j = i; j < n; j++) {
                max = Math.max(max, arr[j]);
                min = Math.min(min, arr[j]);

                sumMax += max;
                sumMin += min;
            }
        }

        return sumMax - sumMin;
    }
}
