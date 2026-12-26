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
    public int count = 0;

    public void dfs(TreeNode node, int maxSoFar){
        if(node == null){
            return;
        }

        if(maxSoFar <= node.val){
            count++;
        }

        maxSoFar = Math.max(maxSoFar, node.val);
        dfs(node.left, maxSoFar);
        dfs(node.right, maxSoFar);
    }

    public int goodNodes(TreeNode root) {
        dfs(root, root.val);
        return count;
    }
}
