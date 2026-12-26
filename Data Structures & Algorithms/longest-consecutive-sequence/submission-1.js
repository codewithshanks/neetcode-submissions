class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {

        const set = new Set(nums);
        let maxSequenceLength = 0;

        //iterate over all numbers from set
        for(let num of set){  
            //skip the number, if its not the start of sequence. i.e middle way number
            if(set.has(num - 1)){
                continue;
            }

            let sequenceLength = 0;
            while(set.has(num)){
                sequenceLength++;
                num++
            }

            maxSequenceLength = Math.max(maxSequenceLength, sequenceLength)

        }

        return maxSequenceLength;

    }
}
