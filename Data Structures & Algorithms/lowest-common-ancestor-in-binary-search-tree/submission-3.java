/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        
        if(root == null){
            return null;
        }

        TreeNode max = p.val > q.val ? p : q;
        TreeNode min = p.val < q.val ? p : q;

        if(max.val < root.val){
            return lowestCommonAncestor(root.left, p, q);
        }

        if(min.val > root.val){
            return lowestCommonAncestor(root.right, p, q);
        }

        return root;
    }
}
