function Heap(comparator){
    const heap = []

    function getParentIndex(index) {
        return Math.floor((index - 1)/2);
    }

    function getLeftIndex(index) {
        return (index * 2) + 1
    }

    function getRightIndex(index) {
        return (index * 2) + 2
    }

    this.size = function(){
        return heap.length;
    }
    
    function swap(a,b){
        [heap[a], heap[b]] = [heap[b], heap[a]]
    }

    function heapifyUp(){
        let index = heap.length - 1;
        while(index > 0 && comparator(heap[getParentIndex(index)] , heap[index]) > 0){
            swap(getParentIndex(index), index)
            index = getParentIndex(index);
        }
    }

    this.add = function(element){
        heap.push(element)
        heapifyUp();
    }
    const self = this

    function heapifyDown(){
        if(self.size() == 0){
            return;
        }
        let index = 0
        while(true){
            let smallestIndex = index;
            let leftIndex = getLeftIndex(index);
            if(leftIndex < heap.length && comparator(heap[leftIndex] , heap[smallestIndex]) < 0){
                smallestIndex = leftIndex
            }
            let rightIndex = getRightIndex(index);
            if(rightIndex < heap.length && comparator(heap[rightIndex] , heap[smallestIndex]) < 0){
                smallestIndex = rightIndex
            }
            if(smallestIndex == index){
                break;
            }
            swap(smallestIndex, index);
            index = smallestIndex
        }
    }

    this.poll = function(){
         if (this.size() === 0) {
            throw new Error('Empty Heap');
        }
        const element = heap[0];
        if (heap.length === 1) {
            heap.pop();
        } else {
            heap[0] = heap.pop();
            heapifyDown();
        }
        return element;
    }

    this.peek = function(){
        if(this.size() == 0){
            throw new Error('Empty Heap')
        }
        return heap[0]
    }

    this.print = function(){
        console.log(heap)
    }

}

class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const heap = new Heap((a,b)=>{
            return b.value - a.value
        })

        const map = {}
        nums.forEach(num => {
            if(map[num] == undefined){
                map[num] = 0
            }
            map[num]++
        })

        Object.keys(map).forEach(key => {
            heap.add({key : key, value : map[key]})
        })

        const result = []
        // heap.print()
        for(let i = 0; i< k; i++){
            result.push(heap.poll().key)
        }

        return result
    }
}
