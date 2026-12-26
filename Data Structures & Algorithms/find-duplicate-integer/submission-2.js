class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums) {
        

        let slow = nums[0] ,  fast = nums[nums[0]];

        while(slow !== fast){
            slow = nums[slow]
            fast = nums[nums[fast]]
        }

        slow = 0
        // fast is at point where slow met fast

        while(slow !== fast){
            slow = nums[slow]
            fast = nums[fast]
        }

        return slow

    }
}
