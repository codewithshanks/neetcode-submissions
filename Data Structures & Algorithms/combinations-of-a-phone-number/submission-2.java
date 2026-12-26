class Solution {
    private void helper(int index, String digits, String list, List<String> result,String[] lettersMap){
        if(list.length() == digits.length()){
            result.add(list);
            return;
        }

        if(index >= digits.length()){
            return;
        }

        for(int i = index; i < digits.length(); i++){
            int num = digits.charAt(i) - '0';
            String letters = lettersMap[ num ];
            for(int j = 0; j < letters.length(); j++){
                list += letters.charAt(j);
                helper(i + 1, digits, list, result, lettersMap);
                list = list.substring(0, list.length() - 1);
            }
        }
    }
    
    public List<String> letterCombinations(String digits) {
        List<String> result = new ArrayList<String>();
        if(digits.length() == 0) return result;

        String[] lettersMap = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};
        helper(0, digits, "", result, lettersMap);

        return result;
    }
}

/* fumbled on
    string.length instead of length() as method
    char to int
    string to int
    edge case digits empty , empty string [""] wrongly return instead of [] 
 */
