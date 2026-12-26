class Solution {

    private HashSet<List<Integer>> result = new HashSet<>();

    private List<Integer> list = new ArrayList<Integer>();

    private void helper(int[] nums, int target, int index){
        if(target == 0){
            result.add(new ArrayList<Integer>(list));
            return;
        }

        if(index >= nums.length || target < 0){
            return;
        }

        list.add(nums[index]);
        helper(nums, target - nums[index], index + 1);

        list.remove(list.size() - 1);
        int nextIndex = index + 1;
        while(nextIndex < nums.length && nums[nextIndex] == nums[index]){
            nextIndex++;
        }
        helper(nums, target, nextIndex);
        
    }

    public List<List<Integer>> combinationSum2(int[] candidates, int target) {
        Arrays.sort(candidates);
        helper(candidates, target, 0);
        return new ArrayList<>(result);
    }
}
