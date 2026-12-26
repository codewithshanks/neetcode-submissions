class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const counter = new Map();
        for(const num of nums){
            const currentCount = counter.get(num) || 0
            counter.set(num, currentCount + 1)
        }

        const maxHeap = new MaxPriorityQueue((entry)=>{
            return entry.count
        })

        for(const [num, count] of counter){
            maxHeap.enqueue({num, count})
        }

        const result = []

        for(let i = 0; i < k; i++){
            const entry = maxHeap.dequeue()
            result.push(entry.num)
        }

        return result
    }
}
