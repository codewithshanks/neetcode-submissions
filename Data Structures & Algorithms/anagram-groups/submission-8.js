/* 
    Voice & Thoughts as text for LLM's evaluation to mimic interview speech.

    Alright, so the question states that we will be given an array of strings and each of those strings might be an anagram of each other or not, they could be unique. And all we have to do is to group anagrams together as a group of strings and return an array of arrays where the internal arrays are group of anagrams grouped together. So the order does not matter, we can return in any order of grouped anagrams. So let's begin.

    Alright, so first we have to figure out a way to identify that the current number, sorry, the current string is an anagram of another string. So we basically need kind of like comparison mechanism which determines that given two strings, they are anagrams. So basically what we have to do is kind of figure out a way to create a hash out of the string. The hash could be anything. For the nine being, consider the brute force way, let's just sort the string. So the sorted version of anagrams will always remind unique. So that is kind of like a hash. You can probably use that. So what happens here is that we will sort each string and we'll create a map. And what we'll do is we will try to have the sorted string as the key and an array as the value and any any string which has the sorted version. Same, we will put it in the same array. And finally we will return all the values from the map which will be grouped arrays.

    So, the time complexity of this string version would be something like order of S. Let's say we consider the length of each string S, the maximum length of a string is S. Then n is the number of strings available, then our solution would have the time complexity of n multiplied by order of S log S since we are sorting each string. So, that takes up a lot of time complexity. Although the space complexity would not be, would be constant because the returned grouped array is just no, actually, the we will have a map. So, the map itself would have all the arrays, right? So, yeah, probably the space complexity would be S multiplied by n as we are creating a map for this. Finally, we are returning an array from that map. So, if you want, we can add it.

    So this above method actually takes up quite a lot of time complexity. If we want to trade it off with space, we can actually think of another kind of optimal solution that is to create a hash out of a frequency counter means that we'll have an array of 26 zeros since we are only dealing with lowercase English letters. What we'll have is an array of 26 characters and we'll increment the count of each index or representing each lowercase letters and then we'll concatenate everything with a comma so which will give us a unique always unique string for each anagram. So if we consider that as a key then also we would be able to return the grouped arrays. So the time complexity here is low because we're not sorting each array, we're just going through each string. So our time complexity would be order of n multiplied by s. Since we can reuse the entire integer counter array, we can reuse if needed. So that is order of one complexity.

    If needed, we can further optimize this into another optimal solution that is to find a canonical form of each string using prime numbers. Let's say if we have an array of 26 prime numbers and we try to multiply each character's prime number, we would get a hash number, which means that in spite of order, the multiplication of prime numbers is always unique, be it in any order. So in that case, we can construct an array of 26 prime numbers dedicated to each lower key single sliders and we can probably multiply those values and find the hash number. Now in the map, we can have that hash canonical number as the key and have an array and push those strings into that. And finally, we can return the same. So this way, we don't even need that extra counter integer array, we could just simply multiply the numbers. But one thing to note is that if the string is very lengthy, then there is a high chance of integer overflow. So if that is the case, we can probably choose something like the counter array method. Or if we want to make it more generic, we want more than just lower key single sliders, we can probably create a hash map of frequency counter where key is the string character itself and the value is the counter. This way, it's more generic and it's more extensible to any Unicode characters. And finally we can use that as the key.

            
*/

class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        
        const anagramGroups = new Map();    //SC - O(N * S) as we store entire strings

        for(const str of strs){
            const hash = this.getHash(str);
            if(!anagramGroups.has(hash)){
                anagramGroups.set(hash, [])
            }

            anagramGroups.get(hash).push( str )
        }

        return anagramGroups.values().toArray();

    }

    /* getHash(str){    //sorted string version. TC O(S * log(S)) for each method call. so entire TC would be O(N * (S * log(S)))
        return str.split('').sort().join('');
    } */

    /* getHash(str){   //counter version TC is O(S) and SC is constant as 26 is fixed length of array for lowercase letters
        const counter = new Array(26).fill(0); //lowercase letters only

        for(const letter of str){
            const index = letter.charCodeAt(0) - 'a'.charCodeAt(0);
            counter[index]++
        }

        return counter.join(',')
    } */

    getHash(str){   //counter version TC is O(S) and SC is constant as 26 is fixed length of array for lowercase letters
        const primes = Solution.getPrimes();
        let hash = 1;
        for(const letter of str){
            const index = letter.charCodeAt(0) - 'a'.charCodeAt(0);
            hash *= primes[index]
        }

        return hash

    }

    static getPrimes(){
        if(Solution.primes){
            return Solution.primes; //use cache if available
        }

        const primes = []

        let num = 2;

        while(primes.length != 26){
            let isPrime = true;
            for(let index = 2; index <= Math.sqrt(num); index++){
                if(num % index === 0){
                    isPrime = false;
                    break;
                }
            }

            if(isPrime){
                primes.push(num);
            }
            num++
        }
        Solution.primes = primes;
        return primes
    }
}
