class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const complements = {}
        for(const index in nums){
            const num = nums[index];
            if(complements[num] != undefined){
                return [Number(complements[num]), Number(index)]
            }
            complements[target - num] = index
        }
    }
}
