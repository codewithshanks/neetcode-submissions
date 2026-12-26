class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums) {
        let maxSoFar = -Infinity;
        let sum = 0;
        for(const num of nums){
            sum = Math.max(sum + num, num)
            if(sum < num){
                sum = num
            }
            maxSoFar = Math.max(maxSoFar, sum)
        }
        return maxSoFar
    }
}
