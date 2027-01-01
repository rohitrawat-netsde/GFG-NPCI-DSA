class Solution {
    minDecreasingSub(arr) {
        let ans = arr.length;

        function solve(index, sequences) {
            if (index === arr.length) {
                ans = Math.min(ans, sequences.length);
                return;
            }

            if (sequences.length >= ans) return;

            let x = arr[index];

            // Try existing subsequences
            for (let i = 0; i < sequences.length; i++) {
                let last = sequences[i][sequences[i].length - 1];

                if (last > x) {
                    sequences[i].push(x);

                    solve(index + 1, sequences);

                    sequences[i].pop();
                }
            }

            // Create a new subsequence
            sequences.push([x]);

            solve(index + 1, sequences);

            sequences.pop();
        }

        solve(0, []);

        return ans;
    }
}