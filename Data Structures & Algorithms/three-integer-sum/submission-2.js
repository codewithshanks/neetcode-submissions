// Thoughts as text for interview simulation.
// so the question states that given an integer array nums, return all the triplets where they sum up to 0 and the triplets should not be repeated but they can be returned in any order. So as far as I can see the array is not sorted so it's not possible to use a two pointer approach. So the obvious solution to apply here is we have to iterate all possible triplets and return the answer. So what we can do here is we will pick a number, I mean pick an index and we will choose it and we will look for the next pair. So again let's say i is the first index and next we will choose j and next we will choose k. All of these shouldn't collide so i will be after j and k will be after j. So what happens now is we will iterate over all possibilities and we will set one possible h case is that there is a possibility of repetitions in the array. So what might happen is that i was the number three and the next index is also three. That means if there was a possible solution that had three in its j position there is a high chance that if the next index is also three it means that we might return a duplicate triplet. So the actual h case that we are trying to solve here is that instead of just doing i++, j++ we should be making sure that the previous element is not different here. It means that if we are moving from i to the next index should make sure that it's not the same as the current value. So if we do that I think we will be doing fine.
class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums = nums.sort((a, b)=>a-b)
        let i = 0, j = 0, k = 0;
        const n = nums.length;
        const target = 0;
        const result = [];

        while(i < n - 2){
            if(i !== 0 && nums[i] === nums[i-1]){   //pick new i element
                i++;
                continue;
            }

            j = i + 1;
            while(j < n - 1){
                if(j !== i + 1 && nums[j] === nums[j - 1]){ //pick new j element
                    j++
                    continue;
                }

                k = j + 1
                while(k < n){
                    if(k !== j + 1 && nums[k] === nums[k - 1]){ //pick new k element
                        k++
                        continue;
                    }

                    if(nums[i] + nums[j] + nums[k] === target){
                        result.push([nums[i], nums[j], nums[k]])
                    }

                    k++;
                }

                j++;
            }

            i++;
        }

        return result;

    }
}
