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

    public class Pair{
        public TreeNode node;
        public boolean visit;
        public Pair(TreeNode node, boolean visit){
            this.node = node;
            this.visit = visit;
        }
    }

    public List<Integer> postorderTraversal(TreeNode root) {
        Deque<Pair> stack = new ArrayDeque<Pair>();
        ArrayList<Integer> result = new ArrayList<Integer>();

        stack.push(new Pair(root, false));

        while(!stack.isEmpty()){
            Pair entry = stack.pop();
            if(entry.node == null) continue;
            if(entry.visit){  //means ready to be visited
                result.add(entry.node.val);
            } else {
                entry.visit = true;
                stack.push(entry);
                stack.push(new Pair(entry.node.right, false));
                stack.push(new Pair(entry.node.left, false));
            }
        }

        return result;
        
    }
}










