
class Solution {
    rotation(n) {
        const used = new Array(n).fill(false);
        const current = [];

        const isValid = (arr) => {
            const deck = [...arr];

            for (let k = 1; k <= n; k++) {
                for (let j = 0; j < k; j++) {
                    deck.push(deck.shift());
                }

                if (deck.shift() !== k) {
                    return false;
                }
            }

            return true;
        };

        const backtrack = () => {
            if (current.length === n) {
                return isValid(current)
                    ? [...current]
                    : null;
            }

            for (let i = 0; i < n; i++) {
                if (used[i]) continue;

                used[i] = true;
                current.push(i + 1);

                const result = backtrack();

                if (result !== null) return result;

                current.pop();
                used[i] = false;
            }

            return null;
        };

        return backtrack();
    }
}
