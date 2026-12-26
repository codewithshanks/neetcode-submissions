class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {

        let maxLength = 0, left = 0, maxCount = 0;
        const counts = {};

        for(let right = 0; right < s.length; right++){
            const char = s[right];
            counts[char] = (counts[char] || 0) + 1;

            // maxCount = Math.max(...Object.values(counts))
            maxCount = Math.max(maxCount, counts[char])


            if(((right - left + 1) - maxCount) > k){
                counts[s[left]]--
                left++
            }

            maxLength = Math.max(maxLength, (right - left + 1))

        }

        return maxLength
    }
}
