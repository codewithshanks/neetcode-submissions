// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {
        console.log(head)
        const clones = new Map(); //<node -> clonedNode>
        clones.set(null, null)// edge case

        let node = head;
        while(node !== null){
            //create clone and cache
            clones.set(node, new Node(node.val, null, null));
            node = node.next;
        }

        node = head;
        while(node !== null){
            const clone = clones.get(node);
            clone.next = clones.get(node.next)
            clone.random = clones.get(node.random)

            node = node.next
        }

        return clones.get(head)

    }
}
