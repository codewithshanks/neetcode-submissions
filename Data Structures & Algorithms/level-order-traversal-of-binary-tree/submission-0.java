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
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> result = new ArrayList<List<Integer>>();
        if (root == null) return result;
        Deque<TreeNode> queue = new ArrayDeque<>();
        queue.addLast(root);
        
        int nodeCount = -1;
        int nextLevelCount = 1;

        while(queue.size() != 0){
            nodeCount = nextLevelCount;
            nextLevelCount = 0;
            List<Integer> list = new ArrayList<Integer>();

            while(nodeCount != 0){
                TreeNode node = queue.removeFirst();
                list.add(node.val);

                if(node.left != null){
                    queue.addLast(node.left);
                    nextLevelCount++;
                }
                if(node.right != null){
                    queue.addLast(node.right);
                    nextLevelCount++;
                }

                nodeCount--;
            }
            
            result.add(list);
        }

        return result;

    }
}
