class Solution {
    /**
     * @param {number[]} arr
     * @returns {number}
     */
    minDecreasingSub(arr) {
        let tails = [];

        for (let x of arr) {
            let left = 0;
            let right = tails.length;

            // Find first element strictly greater than x
            while (left < right) {
                let mid = Math.floor((left + right) / 2);

                if (tails[mid] > x) {
                    right = mid;
                } else {
                    left = mid + 1;
                }
            }

            // Replace or create a new subsequence
            if (left < tails.length) {
                tails[left] = x;
            } else {
                tails.push(x);
            }
        }

        return tails.length;
    }
}