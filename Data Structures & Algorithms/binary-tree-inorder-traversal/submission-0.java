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
    public List<Integer> inorderTraversal(TreeNode root) {
        List<Integer> result = new ArrayList<Integer>();
        Deque<TreeNode> stack = new ArrayDeque<TreeNode>();
        TreeNode current = root;

        while (current != null || stack.size() != 0) {
            if (current != null) {
                stack.push(current);
                current = current.left;
            } else {
                // process current
                TreeNode node = stack.pop();
                result.add(node.val);
                current = node.right;
            }
        }

        return result;
    }
}
