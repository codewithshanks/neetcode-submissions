class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        //edge case - n = 1
        if(nums.length === 1) return nums[0]

        
        const n = nums.length - 1


        let start = 0, end = n;

        while (start <= end) {
            const mid = start + Math.floor((end - start) / 2);
            const current = nums[mid]
            const prev = nums[(mid - 1) < 0 ? n : mid - 1]

            if (current < prev) {
                return current
            } else if (current < nums[end]) {
                end = mid - 1
            } else {
                start = mid + 1
            }

        }

        return -1;

    }
}


