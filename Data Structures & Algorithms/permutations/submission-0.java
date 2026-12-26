class Solution {

    private List<List<Integer>> result;
    private List<Integer> list;

    private void helper(int index, int[] nums, boolean[] seen){
        if(list.size() == nums.length){
            result.add(new ArrayList<Integer>(list));
            return;
        }
        if(index >= nums.length){
            return;
        }

        for(int i = 0; i < nums.length; i++){
            if(seen[i]){
                continue;
            }
            list.add(nums[i]);
            seen[i] = true;
            helper(index + 1, nums, seen);
            list.remove(list.size() - 1);
            seen[i] = false;
        }
    }

    public List<List<Integer>> permute(int[] nums) {
        result = new ArrayList<>();
        list = new ArrayList<Integer>();
        boolean[] seen = new boolean[nums.length];
        helper(0, nums, seen);
        return result;
    }
}
