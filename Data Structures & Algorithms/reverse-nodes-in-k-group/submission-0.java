/**
 * Definition for singly-linked list.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode() {}
 *     ListNode(int val) { this.val = val; }
 *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }
 * }
 */

class Solution {
    public void reverseList(ListNode start, ListNode end){
        ListNode prev = null, node = start;

        while(true){
            ListNode next = node.next;
            node.next = prev;
            prev = node;
            node = next;
            if(prev == end){
                break;
            }
        }

        // ListNode n = end;
        // while(n != null){
        //     System.out.print(n.val + " -> ");
        //     n = n.next;
        // }


        // System.out.println(" ");

    }

    public ListNode reverseKGroup(ListNode head, int k) {
        ListNode root = new ListNode(-1);

        int index = 0;
        ListNode node = head, start = head, newList = root;
        
        while(node != null){
            index++;
            ListNode next = node.next;
            if(index % k == 0){
                //reverse this part [start, end]
                // System.out.println("start " + start.val + " end " + node.val);
                reverseList(start, node);
                newList.next = node;
                newList = start;
                start = next;
            }
            node = next;
        }
        // System.out.println("index " + index);
        if(index % k != 0){
            newList.next = start;
        }

        return root.next;
    }
}
