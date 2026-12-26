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

        const minHeap = new MinPriorityQueue((entry)=>{
            return entry.count
        })

        for(const [num, count] of counter){
            minHeap.enqueue({num, count})
            if(minHeap.size() > k){
                minHeap.dequeue()
            }
        }

        const result = []

        for(let i = 0; i < k; i++){
            const entry = minHeap.dequeue()
            result.push(entry.num)
        }

        return result
    }
}
