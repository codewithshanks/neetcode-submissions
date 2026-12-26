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

    private HashMap<Integer, Integer> map;

    private TreeNode helper(int[] inorder, int iStart, int iEnd, int[] postorder, int pStart, int pEnd){
        if(iStart > iEnd){
            return null;
        }

        TreeNode node = new TreeNode(postorder[pEnd]);

        int iMid = map.get(postorder[pEnd]);

        int rightPartitionSize = iEnd - iMid;

        node.left = helper(inorder, iStart, iMid - 1, postorder, pStart, pEnd - rightPartitionSize - 1);
        node.right = helper(inorder, iMid + 1, iEnd, postorder, pEnd - rightPartitionSize, pEnd - 1);

        return node;
    }


    public TreeNode buildTree(int[] inorder, int[] postorder) {
        map = new HashMap<Integer, Integer>();

        for(int index = 0; index < inorder.length; index++){
            map.put(inorder[index], index);
        }

        return helper(inorder, 0, inorder.length - 1, postorder, 0, postorder.length - 1);
    }
}