/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {TreeNode}
     */
    invertTree(root) {

        if(root == null) {
            return null
        }

        //swap current
        [root.left, root.right] = [root.right, root.left]

        //recursive call
        this.invertTree(root.left)
        this.invertTree(root.right)


        return root;
    }
}
