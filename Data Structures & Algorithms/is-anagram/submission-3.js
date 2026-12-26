class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false;

        const map = {};

        for(const char of s){
            if(map[char] === undefined) map[char] = 0;
            map[char]++;
        }

        for(const char of t){
            if(map[char] === undefined || map[char] === 0){
                return false
            }
            map[char]--;
        }

        return true
    }
}
