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
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
        // 123 + 123
        // 123 + 999
        // 1   + 999
        // 0 + 3123

        const add = function(a,b,carry=0){
            const sum = (a ? a.val : 0) + (b ? b.val : 0) + carry;
            return {sum : sum % 10, carry : Math.floor(sum / 10)}
        }

        let n1 = l1, n2 = l2, carry = 0;
        const result = new ListNode(-1)
        let node = result

        while(n1 || n2 || carry){
            const entry = add(n1, n2, carry);
            node.next = new ListNode(entry.sum)
            node = node.next
            carry = entry.carry
            if(n1) n1 = n1.next
            if(n2) n2 = n2.next
        }

        return result.next


    }
}
