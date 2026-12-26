class Solution {

    private List<List<Integer>> result = new ArrayList<>();

    private List<Integer> list = new ArrayList<Integer>();

    private void helper(int[] nums, int target, int index, int sum){
        if(sum == target){
            result.add(new ArrayList<Integer>(list));
            return;
        }

        if(index >= nums.length || sum > target){
            return;
        }
        
        list.add(nums[index]);
        helper(nums, target, index, sum + nums[index]);

        list.remove(list.size() - 1);
        helper(nums, target, index + 1, sum);

    }

    public List<List<Integer>> combinationSum(int[] nums, int target) {
        helper(nums, target, 0, 0);
        return result;
    }
}
