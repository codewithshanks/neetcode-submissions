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
public class Codec {
    private ArrayList<String> serialized;
    private int index;

    // preorder dfs to serialize
    private void _serialize(TreeNode root) {
        if (root == null) {
            serialized.add(null);
            return;
        }

        serialized.add(String.valueOf(root.val));
        _serialize(root.left);
        _serialize(root.right);
    }

    // Encodes a tree to a single string.
    public String serialize(TreeNode root) {
        serialized = new ArrayList<String>();
        _serialize(root);
        String result = String.join(",", serialized);
        serialized = null;

        return result;
    }

    private TreeNode _deserialize() {
        if (serialized.get(index) == null) {
            index++;
            return null;
        }

        TreeNode node = new TreeNode(Integer.parseInt(serialized.get(index)));
        index++;

        node.left = _deserialize();
        node.right = _deserialize();

        return node;
    }

    // Decodes your encoded data to tree.
    public TreeNode deserialize(String data) {
        String[] tokens = data.split(",");
        serialized = new ArrayList<String>();
        index = 0;

        for (String token : tokens) {
            if ("null".equals(token)) {
                serialized.add(null);
            } else {
                serialized.add(token);
            }
        }

        return _deserialize();
    }
}
