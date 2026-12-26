class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        const countT = new Map()
        const window = new Map()

        let result = "", minLength = Infinity;
        let matches = 0;

        let left = 0;

        for(const c of t){
            countT.set(c, (countT.get(c) || 0) + 1)
        }

        const needed = countT.size; 

        for(let right = 0; right < s.length; right++){
            const c = s[right]
            const updatedCount = (window.get(c) || 0) + 1
            window.set(c, updatedCount)

            if(countT.has(c) && updatedCount === countT.get(c)){
                matches++
            }

            while(matches === needed){
                const currentWindowLength = (right - left + 1)

                if(minLength > currentWindowLength){
                    result = s.substring(left, right + 1)
                    minLength = currentWindowLength
                }

                if(countT.has(s[left]) && countT.get(s[left]) === window.get(s[left])){
                    matches--
                }

                window.set(s[left], window.get(s[left]) - 1)
                left++
            }
        }

        return minLength === Infinity ? "" : result
    }
}
