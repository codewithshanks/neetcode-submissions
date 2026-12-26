class Solution {
    getCanonicalForm(str){
        return str.split('').sort((a,b)=>{
            return a.localeCompare(b)
        }).join('')
    }
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = {};
        for(const str of strs){
            const canonicalForm = this.getCanonicalForm(str);
            if(map[canonicalForm] == undefined){
                map[canonicalForm] = []
            }
            map[canonicalForm].push(str);
        }

        const result = []

        Object.keys(map).forEach(key => {
            result.push(map[key])
        })
        console.log({result});
        return result
    }
}
