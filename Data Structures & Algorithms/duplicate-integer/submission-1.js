class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        for(let i=0;i<20000000;i++){}
        return (new Set(nums)).size != nums.length
    }
}
