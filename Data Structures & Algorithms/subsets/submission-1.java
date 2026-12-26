class Solution {

    /* private void helper(int[] nums, int index, List<List<Integer>> list){
        if(index >= nums.length) return;

        int size = list.size();

        for(int i = 0; i < size; i++){
            ArrayList<Integer> copy = new ArrayList<Integer>(list.get(i));
            copy.add(nums[index]);
            list.add(copy);
        }

        helper(nums, index + 1, list);
    } */

    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        result.add(new ArrayList<Integer>());

        for(int num : nums){
            int size = result.size();

            for(int i = 0; i < size; i++){
                ArrayList<Integer> copy = new ArrayList<Integer>(result.get(i));
                copy.add(num);
                result.add(copy);
            }
        }

        return result;
    }
}
