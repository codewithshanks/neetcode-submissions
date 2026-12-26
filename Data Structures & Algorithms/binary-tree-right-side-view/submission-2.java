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
    public List<Integer> rightSideView(TreeNode root) {
        List<Integer> result = new ArrayList<Integer>();
        
        if(root == null){
            return result;
        }

        Queue<TreeNode> Q = new ArrayDeque<TreeNode>();

        Q.offer(root);
        int levelWidth = 1;

        while(Q.size() != 0){
            int n = levelWidth;
            int nextLevelWidth = 0;

            while(n != 0){
                TreeNode node = Q.poll();

                if(node.left != null){
                    Q.offer(node.left);
                    nextLevelWidth++;
                }
                if(node.right != null){
                    Q.offer(node.right);
                    nextLevelWidth++;
                }

                if(n == 1){
                    result.add(node.val);
                }
                n--;
            }

            levelWidth = nextLevelWidth;
        }

        return result;

    }
}
