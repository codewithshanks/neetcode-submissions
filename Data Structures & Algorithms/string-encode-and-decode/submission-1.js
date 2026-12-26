/* 
    Thoughts as text for llm evaluation:

    Alright, so coming back to this question, encode and decode strings. It says that we have to encode a list of strings to a string and then decode that encoded string back to the original string lists. Alright, so the first thing that comes to my mind is let's serialize every single sentence into a single string and then return it. So basically what happens is it's kind of like joining those strings comma separated. But the problem here is that if you just use comma, then obviously if the string itself had a comma, it would fail. So it's not a viable solution. So furthermore, if I had to think, let's say we come up with a very, very impractical string delimiter. Let's say it has some kind of hash. Let's say for an example here, I say colon colon open bracket open bracket as the delimiter. Most probably it might not be the case that this particular delimiter is actually a string, but the chances are never zero. So that route also does not work here.

    So, the solution that I can actually think of is let's have a number first which actually means the actual number of letters the next particular string has. So, every encoded string will have a number at the beginning. Right? So, what happens is we will construct the number of letters and add it to the string and then the actual string itself. So, if we kind of encode it with this, we probably might solve this issue.

    But just having the number itself might cause a little trouble with one edge case. It seems like the string, each string can be of length 0 to 100. So, 0 is also included. So, in case there was empty strings, this would fail because we try to pass whatever number we have and we will try to get that number and then go to the next one.

    Meaning that let's say first character first string is of empty string of length 0 the next one is apple of length 5 so our string encoded string would look something like 0 and then 5 and then apple so if we don't handle this particular empty string edge case there are quite a few chances that the algorithm might not fail because we try to pass whatever number we have right so we should probably have kind of like a delimiter after that particular number so that we know that it it's not the second number let's say for an example the first solution that I came up with will look like empty string apple will have 0 5 apple but it would not work so the next possible solution that I can come up with is 0 dollar dollar means the number ends here alright so the passing works something like this they start if we have a number we will we will proceed constructing a numeric string until we see dollar so if we find the dollar it means that we should pass the numeric string that we found so far it becomes the length and what we can do is we will iterate the next possible letters with that particular length and we will push that particular string back into the decoded strings array. So, that would work.
    
 */


class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let encodedString = "";

        for(const str of strs){
            const length = str.length;
            encodedString += length + "$" + str; //eg : 5$apple
        }
        /* eg : apple, orange -> 5$apple6$orange
            edge case - "" empty string - would give 0 length, starts with next one. 0$5$apple
        
         */
        return encodedString;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const decodedStrings = [];

        let index = 0;
        let numberPart = "";
        while(index < str.length){
            const char = str[index];
            if(Solution.isNumber(char)){
                numberPart += char;
                index++;
            } else if(char === "$"){
                index++; //move next to $
                const length = Number(numberPart);
                const nextIndex = index + length;
                const currentWord = str.substring(index, nextIndex);
                index = nextIndex;
                numberPart = "";
                decodedStrings.push(currentWord)
            }
        }

        return decodedStrings;

    }

    static isNumber(char){
        return char.charCodeAt(0) >= '0'.charCodeAt(0) && char.charCodeAt(0) <= '9'.charCodeAt(0)
    }
}
