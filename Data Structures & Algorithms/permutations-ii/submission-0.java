class Solution {

    private List<List<Integer>> result;
    private List<Integer> list;

    private void helper(int[] nums, boolean[] seen){
        if(list.size() == nums.length){
            result.add(new ArrayList<Integer>(list));
            return;
        }

        for(int i = 0; i < nums.length; i++){
            if(seen[i]) continue;
            if(i > 0 && nums[i] == nums[i-1] && seen[i - 1] == false) continue;

            list.add(nums[i]);
            seen[i] = true;
            helper(nums, seen);
            list.remove(list.size() - 1);
            seen[i] = false;
        }
    }

    public List<List<Integer>> permuteUnique(int[] nums) {
        Arrays.sort(nums);
        result = new ArrayList<>();
        list = new ArrayList<Integer>();
        boolean[] seen = new boolean[nums.length];
        helper(nums, seen);
        return result;
    }
}
