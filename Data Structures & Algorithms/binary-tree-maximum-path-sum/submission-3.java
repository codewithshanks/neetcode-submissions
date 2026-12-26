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
    private int max;

    public int maxPathSum(TreeNode root) {
        max = Integer.MIN_VALUE;
        dfs(root);
        return max;
    }

    private int dfs(TreeNode node) {
        if (node == null) {
            return 0;
        }

        // Ignore negative contributions from either subtree.
        int leftGain = Math.max(dfs(node.left), 0);
        int rightGain = Math.max(dfs(node.right), 0);

        // A path can pass through this node and use both children.
        int pathThroughNode = node.val + leftGain + rightGain;
        max = Math.max(max, pathThroughNode);

        // Return the best single-branch path to the parent.
        return node.val + Math.max(leftGain, rightGain);
    }
}


// class Solution {
//     private int max = Integer.MIN_VALUE;

//     public int helper(TreeNode root) {
//         if(root == null){
//             return 0;
//         }

//         int leftPathSum = helper(root.left);
//         int rightPathSum = helper(root.right);

//         int fullSubtree = leftPathSum + rightPathSum + root.val;
//         max = Math.max(max, Math.max(Math.max(root.val + leftPathSum, root.val + rightPathSum), Math.max(fullSubtree, root.val)));

//         return Math.max(root.val , root.val + Math.max(leftPathSum, rightPathSum));
//     }

//     public int maxPathSum(TreeNode root) {
//         helper(root);
//         return max;
//     }
// }
