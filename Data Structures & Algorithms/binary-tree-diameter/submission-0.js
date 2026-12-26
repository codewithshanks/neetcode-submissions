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
     * @return {number}
     */
    diameterOfBinaryTree(root) {

        let max = 0;

        const getDepth = function(node){
            if(node === null){
                return 0
            }

            const leftDepth = getDepth(node.left)
            const rightDepth = getDepth(node.right)
            const maxDepth = 1 + Math.max(leftDepth, rightDepth)
            const diameter = leftDepth + rightDepth

            max = Math.max(max, maxDepth - 1, diameter)

            return maxDepth

        }

        getDepth(root)

        return max
    }
}
