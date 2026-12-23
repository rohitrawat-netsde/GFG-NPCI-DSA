
class Solution {
    largestPermutation(arr) {
        let n = arr.length;

        let deque = new Array(2 * n + 1);

        let left = n;
        let right = n;

        for (let num of arr) {

            if (
                left === right ||
                num >= deque[left]
            ) {
                deque[--left] = num;
            } else {
                deque[right++] = num;
            }
        }

        return deque.slice(left, right);
    }
}
