class Solution {
// TC = 4^N -> actually 2^K , where K = 2*N (twice open and closed brackets) => 2^(2*N) => (2^2)^(N) => 4^N
    private void backtrack(int openCount, int closedCount, int n, StringBuilder path, List<String> result){
        if(closedCount == n){
            result.add(path.toString());
            return;
        }

        if(openCount < n){
            path.append("(");
            backtrack(openCount + 1, closedCount, n, path, result);
            path.deleteCharAt(path.length() - 1);
        }

        if(openCount > closedCount && closedCount < n){ 
            path.append(")");
            backtrack(openCount, closedCount + 1, n, path, result);
            path.deleteCharAt(path.length() - 1);
        }


    }


    public List<String> generateParenthesis(int n) {
        List<String> result = new ArrayList<String>();
        backtrack(0, 0, n, new StringBuilder(), result);
        return result;
    }
}

