/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
        
        const queue = new MinPriorityQueue(node => node.val)

        for(let list of lists){
            while(list){
                queue.enqueue(list)
                list = list.next
            }
        }

        let head = new ListNode(-1), node = head

        while(queue.size() > 0){
            const entry = queue.dequeue()
            node.next = entry
            node = entry
        }

        return head.next

    }
}
