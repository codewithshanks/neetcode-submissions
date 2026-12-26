class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if(s2.length < s1.length){
            return false
        }

        const counts = new Map(), n1 = s1.length;

        for(const c of s1){
            counts.set(c, (counts.get(c) || 0) + 1)
        }

        const isPermutation = (a,b) => {
            if(a.size !== b.size){
                return false;
            }

            for(const [c,v] of a){
                if(!b.has(c) || a.get(c) !== b.get(c)) {
                    return false
                }
            }

            return true
        }

        let left = 0;
        const window = new Map();

        for(let right = 0; right < s2.length; right++){
            const c = s2[right]
            window.set(c, (window.get(c) || 0) + 1)

            if((right - left + 1) < n1){
                continue
            }

            if(isPermutation(counts, window)){
                return true
            }

            const leftChar = s2[left]
            window.set(leftChar, window.get(leftChar) - 1)

            if(window.get(leftChar) === 0){
                window.delete(leftChar)
            }

            left++

        }

        return false
    }
}
