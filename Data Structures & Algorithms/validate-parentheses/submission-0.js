class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = [];

        const isProperPair = function(opening, closing){
            return ((opening == '(' && closing == ')') 
                    || (opening === '[' && closing === ']') 
                    || (opening === '{' && closing === '}'))
        }

        for(const c of s){
            if("([{".includes(c) || stack.length === 0){
                stack.push(c)
            } else if(isProperPair(stack[stack.length - 1], c)){
                stack.pop()
            } else {
                return false
            }
        }

        return stack.length === 0
    }
}
