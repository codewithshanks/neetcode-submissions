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
    public List<Integer> preorderTraversal(TreeNode root) {
        Deque<TreeNode> stack = new ArrayDeque<TreeNode>();
        ArrayList<Integer> result = new ArrayList<Integer>();

        TreeNode current = root;
        while(current != null || !stack.isEmpty()){
            if(current != null){
                //process the node directly
                result.add(current.val);
                if(current.right != null){
                    stack.push(current.right);
                }
                current = current.left;
            } else {
                current = stack.pop();
            }
        }

        return result;

    }
}