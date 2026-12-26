class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums = nums.sort((a,b) => a-b)
        const result = []
        let a = 0;
        while(a < nums.length - 2){
            let b = a + 1;
            let c = nums.length - 1;
            while(b < c){
                const sum = nums[a] + nums[b] + nums[c]
                if(sum == 0){
                    result.push([nums[a] , nums[b] , nums[c]])
                    let skip = nums[b]
                    while(nums[b] == skip && b < c){
                        b++
                    }
                    skip = nums[c]
                    while(nums[c] == skip && b < c){
                        c--;
                    }
                } else if(sum < 0){
                    b++;
                } else {
                    c--;
                }
            }
            let i = a;
            while(nums[i] == nums[a]){
                i++;
            }
            a = i;
        }

        return result
    }
}
