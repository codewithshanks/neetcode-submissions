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
	//index map
	private HashMap<Integer, Integer> map;

	public TreeNode helper(int[] preorder, int pStart, int pEnd, int[] inorder, int iStart, int iEnd){
		if(pStart > pEnd){
			return null;
		}

		TreeNode root = new TreeNode(preorder[pStart]);
		//figure out left and right

		int mid = map.get(root.val);

		int leftNodesCount = mid - iStart;
		//int rightNodesCount = iEnd - mid;

		root.left = helper(preorder, pStart + 1, pStart + leftNodesCount, inorder, iStart, mid - 1);
		root.right = helper(preorder, pStart + leftNodesCount + 1, pEnd, inorder, mid + 1,  iEnd);

		return root;


	}

    public TreeNode buildTree(int[] preorder, int[] inorder) {
    	map = new HashMap<Integer, Integer>();
        for(int i = 0; i < inorder.length; i++){
        	map.put(inorder[i], i);
        }

        return helper(preorder, 0, preorder.length - 1, inorder, 0, inorder.length - 1);
    }
}


/*
			7

		11		22

			13		40


			0 	1   2   3   4
preorder = [07, 11, 22, 13, 40]
			 s   			 e 
			        s 		 e

			0   1   2   3   4
inorder =  [11, 07, 13, 22, 40]
			 s 	 m			 e
			 		s        e





*/