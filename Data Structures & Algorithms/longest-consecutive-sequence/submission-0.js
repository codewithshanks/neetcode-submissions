class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const set = new Set(nums);

        let global_max = 0;

        set.forEach(num => {
            if(!set.has(num - 1)){
                //starting num
                let local_max = 0;
                while(set.has(num)){
                    local_max++;
                    num++;
                }
                global_max = Math.max(global_max, local_max);
            }
        })

        return global_max

    }
}
