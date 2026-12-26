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

//morris traversal
class Solution {
    public List<Integer> inorderTraversal(TreeNode root) {
        List<Integer> result = new ArrayList<Integer>();
        
        TreeNode current = root;

        while(current != null){
            //find predecessor of current (right most node of left tree)
            if(current.left == null){
                //process current and move right
                result.add(current.val);
                current = current.right;
            } else {
                TreeNode pre = current.left;
                while(pre.right != null && pre.right != current){
                    pre = pre.right;
                }

                if(pre.right == null){
                    //temp thread to current
                    pre.right = current;
                    current = current.left;
                } else {
                    //cycled back -> current == pre
                    pre.right = null;
                    result.add(current.val);
                    current = current.right;
                }
            }
        }

        return result;
    }
}

/* 
//Iterative variant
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
} */
