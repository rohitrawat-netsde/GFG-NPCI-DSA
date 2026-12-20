
class Solution {
    longCommSubstr(s1, s2) {
        let maxLen = 0;

        for (let i = 0; i < s1.length; i++) {
            for (let j = i; j < s1.length; j++) {

                let sub = s1.substring(i, j + 1);

                if (s2.includes(sub)) {
                    maxLen = Math.max(maxLen, sub.length);
                }
            }
        }

        return maxLen;
    }
}
