class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {

        const dq = []   //indexes of nums
        const result = []
        
        let left = 0

        for(let right = 0; right < nums.length; right++){
            const num = nums[right]
            
            if(right - left + 1 < k){
                while(dq.length && nums[dq[dq.length - 1]] < num){
                    dq.pop()
                }
                dq.push(right)
                // console.log('lff',dq.map(d => nums[d]))
            } else {
                // console.log({num})
                // console.log('bfr',dq.map(d => nums[d]))
                // console.log('bfr i',dq)
                while(dq.length && nums[dq[dq.length - 1]] < num){
                    dq.pop()
                }
                dq.push(right)
                // console.log('aft',dq.map(d => nums[d]))
                // console.log('aft i',dq)
                result.push(nums[dq[0]])
                if(dq[0] === left){
                    dq.shift()
                }
                left++
            }
        }

        return result
    }
}
