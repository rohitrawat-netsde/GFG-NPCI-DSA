class Solution {
    /**
     * @param {number[]} arr
     * @returns {number}
     */
    minSubsets(arr) {
        arr.sort((a, b) => a - b);

        let maxFreq = 1;
        let count = 1;

        for (let i = 1; i < arr.length; i++) {
            if (arr[i] === arr[i - 1]) {
                count++;
            } else {
                count = 1;
            }

            maxFreq = Math.max(maxFreq, count);
        }

        return maxFreq;
    }
}