
class Solution {
    largestPermutation(arr) {
        let n = arr.length;
        let best = null;

        function isGreater(a, b) {
            if (b === null) return true;

            for (let i = 0; i < a.length; i++) {
                if (a[i] > b[i]) return true;
                if (a[i] < b[i]) return false;
            }

            return false;
        }

        function solve(index, result) {
            if (index === n) {
                if (isGreater(result, best)) {
                    best = [...result];
                }
                return;
            }

            // Choice 1: Insert at beginning
            result.unshift(arr[index]);
            solve(index + 1, result);
            result.shift();

            // Choice 2: Insert at end
            result.push(arr[index]);
            solve(index + 1, result);
            result.pop();
        }

        solve(0, []);

        return best;
    }
}
