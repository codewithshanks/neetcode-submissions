class Solution {

    private void backtrack(String s, int index, List<String> parts, List<List<String>> result){
        
        if(index >= s.length()){
            result.add(new ArrayList<>(parts));
            return;
        }

        //handle substring from current index
        for(int end = index; end < s.length(); end++){
            if(isPalindrome(s, index, end)){
                parts.add(s.substring(index, end + 1));
                backtrack(s, end + 1, parts, result);
                parts.remove(parts.size()-1);
            }
        }

        //handle next index

        //goto next non-duplicate entry index
        // backtrack




    }

    private boolean isPalindrome(String s, int start, int end){

        while(start <= end){
            if(s.charAt(start) != s.charAt(end)){
                return false;
            }
            start++;
            end--;
        }
        return true;

    }

    public List<List<String>> partition(String s) {
        List<List<String>> result = new ArrayList<>();
        backtrack(s, 0, new ArrayList<String>(), result);
        return result;
    }
}

/* 

aaab

a a a b
a aa b
aa a b
aaa b



 */
