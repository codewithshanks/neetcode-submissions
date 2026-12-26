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
     * @return {void}
     */
    reorderList(head) {
        let slow = head, fast = head

        // console.log({head})

        while(fast && fast.next && fast.next.next){
            slow = slow.next
            fast = fast.next.next
        }

        let secondHalf = slow.next; //second half first element
        let node = secondHalf;
        // console.log({secondHalf})

        const stack = []
        while(node){
            stack.push(node)
            node = node.next
        }

        // console.log({stack})


        let resultHead = new ListNode(), resultNode = resultHead;
        node = head;

        while(node !== secondHalf){
            resultNode.next = node
            resultNode = node
            node = node.next

            if(stack.length > 0){
                resultNode.next = stack.pop()
                resultNode = resultNode.next
            }
            
            resultNode.next = null

        }

        return resultHead.next
    }
}
