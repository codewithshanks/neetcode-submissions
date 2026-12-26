class Solution {
    // nCk = ( n! )/( k! * (n - k)! )
    // TC - n * n(C)k , SC - n
    private void helper(int index, int n, int k, List<Integer> list, List<List<Integer>> result){
        if(list.size() == k){
            result.add(new ArrayList<Integer>(list));
            return;
        }

        if(index > n){  //[1 to N are allowed (N inclusive)]
            return;
        }


        for(int i = index; i <= n; i++){
            list.add(i);
            helper(i + 1, n, k, list, result);
            list.remove(list.size() - 1);
        }

    }

    // TC - n * 2^n , SC - n
/* 
    private void helper(int index, int n, int k, List<Integer> list, List<List<Integer>> result){
        if(list.size() == k){
            result.add(new ArrayList<Integer>(list));
            return;
        }

        if(index > n){  //[1 to N are allowed (N inclusive)]
            return;
        }

        list.add(index);
        helper(index + 1, n, k, list, result);
        list.remove(list.size() - 1);
        helper(index + 1, n, k, list, result);
    }
 */
    public List<List<Integer>> combine(int n, int k) {
        List<List<Integer>> result = new ArrayList<List<Integer>>();
        helper(1, n, k, new ArrayList<Integer>(), result);
        return result;
    }
}