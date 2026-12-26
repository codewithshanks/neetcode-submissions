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
    private boolean dfs(TreeNode node, int targetSum, int sum){
        if(node == null){
            return false;
        }

        sum += node.val;

        if(node.left == null && node.right == null){    //check if it is leaf
            return sum == targetSum;
        }

        return dfs(node.left, targetSum, sum) || dfs(node.right, targetSum, sum);
    }

    public boolean hasPathSum(TreeNode root, int targetSum) {
        return dfs(root, targetSum, 0);
    }
}