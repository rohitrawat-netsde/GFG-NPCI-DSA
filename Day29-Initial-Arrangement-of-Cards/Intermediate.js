
class Solution {
    rotation(n) {
        const deck = [];

        for (let k = n; k >= 1; k--) {

            // Insert card at front
            deck.unshift(k);

            // Reverse rotation
            const rotations = k % deck.length;

            for (let j = 0; j < rotations; j++) {
                deck.unshift(deck.pop());
            }
        }

        return deck;
    }
}
