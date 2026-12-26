class Solution {

    private void helper(int index, int[] nums, List<Integer> path, List<List<Integer>> result){
        if(index >= nums.length){
            result.add(new ArrayList<Integer>(path));
            return;
        }

        path.add(nums[index]);
        helper(index + 1, nums, path, result);
        path.remove(path.size() - 1);

        int nextIndex = index + 1;
        while(nextIndex < nums.length && nums[nextIndex] == nums[index]){
            nextIndex++;
        }

        helper(nextIndex, nums, path, result);
    }


    public List<List<Integer>> subsetsWithDup(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> result = new ArrayList<>();
        helper(0, nums, new ArrayList<Integer>(), result);
        return result;
    }
}
