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
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        
        // D 1 2n 3 4e NULL , n = 2
        // D 1n 2e , n = 1
        // Dn 1e , n = 1

        let dummyHead = new ListNode(-1, head)

        let last = head
        let count = 1

        while(count < n){
            last = last.next
            count++
        }

        // now last is the nth from first
        let prev = dummyHead

        while(last.next !== null){
            last = last.next
            prev = prev.next
        }


        //prev is before the element to be removed
        prev.next = prev.next.next

        return dummyHead.next

    }
}
