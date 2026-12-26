class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let result = '';
        strs.forEach(str => {
            result += str.length + "$" + str
        })
        return result;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let number = '';
        const result = []
        let i = 0;
        while(i < str.length){
            if(str[i] == "$"){
                i++;
                result.push( str.slice(i, i + Number(number)) )
                i = i + Number(number)
                number = '';
            } else {
                number += str[i];
                i++;
            }
        }
        return result
    }
}
