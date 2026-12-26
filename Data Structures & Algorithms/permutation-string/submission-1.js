class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if(s1.length > s2.length) return false

        const targetFreq = new Array(26).fill(0)
        const sourceFreq = new Array(26).fill(0)

        const getIndexForChar = c => c.charCodeAt(0) - 'a'.charCodeAt(0)

        for(const c of s1){
            const index = getIndexForChar(c)
            targetFreq[index]++
        }

        const isPermutation = (a, b) => {
            for(let index = 0; index < a.length; index++){
                if(a[index] !== b[index]) return false
            }

            return true
        }

        let left = 0;
        const windowSize = s1.length;
        for(let right = 0; right < s2.length; right++){
            const index = getIndexForChar(s2[right])
            sourceFreq[index]++
            if((right - left + 1) < windowSize){
                continue;
            }

            if(isPermutation(targetFreq, sourceFreq)){
                return true
            }

            const leftChar = s2[left]
            const leftIndex = getIndexForChar(leftChar)
            sourceFreq[leftIndex]--

            left++
        }

        return false
    }
}
