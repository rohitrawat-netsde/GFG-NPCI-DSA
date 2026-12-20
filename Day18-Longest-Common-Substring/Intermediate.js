
class Solution {
    longCommSubstr(s1, s2) {
        let maxLen = 0;

        for (let i = 0; i < s1.length; i++) {
            for (let j = 0; j < s2.length; j++) {

                let k = 0;

                while (
                    i + k < s1.length &&
                    j + k < s2.length &&
                    s1[i + k] === s2[j + k]
                ) {
                    k++;
                }

                maxLen = Math.max(maxLen, k);
            }
        }

        return maxLen;
    }
}
