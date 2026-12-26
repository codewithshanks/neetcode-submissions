class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        //[1 2 3 4 5]
        let start = 0, end = nums.length - 1

        while(start <= end){
            const mid = start + Math.floor((end - start)/2)

            if(nums[mid] === target){
                return mid
            } else if((nums[mid] < nums[end])){
                if(nums[mid] <= target && target <= nums[end]){
                    start = mid + 1
                } else {
                    end = mid - 1
                }
            } else {
                if(nums[start] <= target && target <= nums[mid]){
                    end = mid - 1
                } else {
                    start = mid + 1
                }
            }
        }

        return -1
    }
}
