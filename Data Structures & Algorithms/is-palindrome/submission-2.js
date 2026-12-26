class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const isValidChar = c => {
            const charCode = c.charCodeAt(0);
            if((charCode >= 'A'.charCodeAt(0) && charCode <= 'Z'.charCodeAt(0)) ||
             (charCode >= 'a'.charCodeAt(0) && charCode <= 'z'.charCodeAt(0)) || 
             (charCode >= '0'.charCodeAt(0) && charCode <= '9'.charCodeAt(0))){
                return true
            }

            return false
        }
        s = s.toLowerCase()
        s = s.split('').filter(isValidChar).join('')

        let start = 0, end = s.length - 1

        while(start < end){
            if(s[start] !== s[end]){
                return false
            }
            start++
            end--
        }

        return true
    }
}
