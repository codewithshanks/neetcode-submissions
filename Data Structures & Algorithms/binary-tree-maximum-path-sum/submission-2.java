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
    private int max = Integer.MIN_VALUE;

    public int helper(TreeNode root) {
        if(root == null){
            return 0;
        }

        int leftPathSum = helper(root.left);
        int rightPathSum = helper(root.right);

        int fullSubtree = leftPathSum + rightPathSum + root.val;
        max = Math.max(max, Math.max(Math.max(root.val + leftPathSum, root.val + rightPathSum), Math.max(fullSubtree, root.val)));

        return Math.max(root.val , root.val + Math.max(leftPathSum, rightPathSum));
    }

    public int maxPathSum(TreeNode root) {
        helper(root);
        return max;
    }
}
