
/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number}
 */

class Solution {
    longestEqualK(arr, k) {
        let n = arr.length;

        let left = 0;
        let sum = 0;
        let ans = 0;

        let deque = [];
        let head = 0;

        for (let right = 0; right < n; right++) {

            sum += arr[right];

            // Maintain decreasing deque
            while (
                deque.length > head &&
                arr[deque[deque.length - 1]] <= arr[right]
            ) {
                deque.pop();
            }

            deque.push(right);

            // Shrink window while cost exceeds k
            while (left <= right) {
                let maxVal = arr[deque[head]];
                let len = right - left + 1;

                let cost = maxVal * len - sum;

                if (cost <= k) {
                    break;
                }

                sum -= arr[left];

                if (deque[head] === left) {
                    head++;
                }

                left++;
            }

            ans = Math.max(ans, right - left + 1);
        }

        return ans;
    }
}
