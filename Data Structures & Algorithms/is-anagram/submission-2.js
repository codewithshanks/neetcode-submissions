class Solution {
    getCode(ch) {
        return ch.charCodeAt(0) - 'a'.charCodeAt(0);
    }

    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const freq = new Array(26).fill(0);
        
        s.split('').forEach(ch => {
            freq[this.getCode(ch)]++;
        })

        let result = true

        t.split('').forEach(ch => {
            freq[this.getCode(ch)]--;
        })

        freq.forEach(num => {
            if(num != 0){
                result = false
            }
        })

        return result
    }
}
