
/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number}
 */

class Solution {
    longestEqualK(arr, k) {
        let n = arr.length;

        const isPossible = (len) => {
            let deque = [];
            let head = 0;
            let sum = 0;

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

                let left = right - len + 1;

                if (left > 0) {
                    sum -= arr[left - 1];
                }

                if (left >= 0) {
                    // Remove indices outside the window
                    while (
                        deque.length > head &&
                        deque[head] < left
                    ) {
                        head++;
                    }

                    let maxVal = arr[deque[head]];
                    let cost = maxVal * len - sum;

                    if (cost <= k) {
                        return true;
                    }
                }
            }

            return false;
        };

        let low = 1;
        let high = n;
        let ans = 0;

        while (low <= high) {
            let mid = Math.floor((low + high) / 2);

            if (isPossible(mid)) {
                ans = mid;
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }

        return ans;
    }
}
