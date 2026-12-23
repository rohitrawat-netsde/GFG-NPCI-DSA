
class Solution {
    largestPermutation(arr) {
        let front = [];
        let back = [];

        for (let num of arr) {

            if (
                front.length === 0 ||
                num >= front[front.length - 1]
            ) {
                front.push(num);
            } else {
                back.push(num);
            }
        }

        return [...front.reverse(), ...back];
    }
}
