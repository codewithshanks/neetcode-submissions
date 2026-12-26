class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const anagramMap = new Map()

        for(const word of strs){

            const sortedWord = word.split('').sort().join('')
            if(!anagramMap.has(sortedWord)) {
                anagramMap.set(sortedWord, [])
            }
            anagramMap.get(sortedWord).push(word)
        }

        return anagramMap.values().toArray()
    }
}
