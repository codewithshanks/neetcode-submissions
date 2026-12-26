/* 
    thoughts as notes.
    Alright, so the question states that we have to find the longest substring without repeating characters and return the length of that particular string. So, what should we do? A nice solution that I can think of is just I trade over all possible substring of all possible length and find if it is a substring without a repeating character. So, for this to find if the substring doesn't have any characters, we probably have to use a set. Alright, so how are we going to do that? Let's do something like this, we'll pick an index and we will try to fix that as a starting point and we'll have another nested loop inside it, J that starts after the index I and what will happen is we will increment J until a point where there is a loop. There is no repeated characters, right? So, for that we can use a set for that. So, we can reuse the set and we'll continuously add the J index if it does not already exist. So, the time complexity that this would take is roughly O of n square and the space complexity is O of n. But we can think of another optimal solution because should we iterate this nestedly, I think we can solve this in order of n time complexity. So, what we are actually going to do is we will pick the current index, we will have the set, we will have a global maximum length variable that contains the maximum length so far.
    And then what happens is we will increment the index until we find some repeating characters. So the set is being filled and at each index we will update the global maximum length found so far with the current length if it is greater and if we happen to find a repeating character, let's say the set already contains the next character, what we will do is we will track the starting point of the substring using a start index. So we will increment the start index and before incrementing it what we will do is we will remove that string at that start index position from the set and then we will iterate the loop again if it still if the substring still contains the current character we will do the same thing until we don't have duplicates in the set. So until the current character can be put into the set we will continuously remove the start index element from the set we will increment the start index. So at a point it could reach to the point where the set is empty and we are able to put it or the element used to be somewhere in the middle and it got removed and we can proceed with the current element.
    And then we can probably start doing the same. So, this is the actual solution that we can use and in case there is a follow up to return the substring as well, we can probably add another variable and what we can do is each time we update the maximum length, we will also assign the substring there or let's say it's way better to store the end index because we already tracked the start index. So, probably we can do that, we will track the start index already, now we will track the end index as well. So, after that we can return the substring with the start and end index parameters and we will get the solution.

 */

class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let index = 0, startIndex = 0;
        let maxStart = 0, maxEnd = s.length - 1;
        let maxLength = 0;
        const set = new Set();

        while(index < s.length){
            const currentChar = s[index];
            if(!set.has(currentChar)){
                set.add(currentChar);
                // maxLength = Math.max(maxLength, set.size)
                if(maxLength < set.size){   //follow up to return substring in case
                    maxLength = set.size
                    maxStart = startIndex
                    maxEnd = index;
                }
            } else {
                while(set.has(currentChar)){
                    set.delete( s[startIndex] )
                    startIndex++
                }
                set.add(currentChar)
            }
            index++;
        }
        // console.log(s.substring(maxStart, maxEnd + 1))
        return maxLength;

    }
}
