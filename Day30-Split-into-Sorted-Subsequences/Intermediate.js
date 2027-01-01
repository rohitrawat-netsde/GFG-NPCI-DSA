class Solution {
    minDecreasingSub(arr) {
        let tails = [];

        for (let x of arr) {
            let index = -1;
            let best = Infinity;

            for (let i = 0; i < tails.length; i++) {
                if (tails[i] > x && tails[i] < best) {
                    best = tails[i];
                    index = i;
                }
            }

            if (index === -1) {
                tails.push(x);
            } else {
                tails[index] = x;
            }
        }

        return tails.length;
    }
}