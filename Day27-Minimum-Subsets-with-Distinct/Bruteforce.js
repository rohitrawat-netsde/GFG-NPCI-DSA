class Solution {
    /**
     * @param {number[]} arr
     * @returns {number}
     */
    minSubsets(arr) {
        let maxFreq = 0;

        for (let i = 0; i < arr.length; i++) {
            let count = 0;

            for (let j = 0; j < arr.length; j++) {
                if (arr[i] === arr[j]) {
                    count++;
                }
            }

            maxFreq = Math.max(maxFreq, count);
        }

        return maxFreq;
    }
}