class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false;

        const count = new Array(26).fill(0)
        
        for(const char of s){
            const index = char.charCodeAt(0) - 'a'.charCodeAt(0);
            count[index]++;
        }

        for(const char of t){
            const index = char.charCodeAt(0) - 'a'.charCodeAt(0);
            if(count[index] === 0){
                return false
            }
            count[index]--;
        }

        return true
    }
}
