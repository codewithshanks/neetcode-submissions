class Solution {

    private boolean backtrack(char[][] board, String word, int row, int col, int matched, boolean[][] visited){
        if(matched == word.length()){
            return true;
        }

        if(row < 0 || col < 0 || row >= board.length || col >= board[0].length || visited[row][col] == true){
            return false;
        }

        if(board[row][col] == word.charAt(matched)){
            matched++;
        } else {
            matched = 0;
        }
        
        visited[row][col] = true;
        boolean result = backtrack(board, word, row + 1, col, matched, visited)
                            || backtrack(board, word, row - 1, col, matched, visited)
                            || backtrack(board, word, row, col + 1, matched, visited)
                            || backtrack(board, word, row, col - 1, matched, visited);
        visited[row][col] = false;

        return result;
    }

    public boolean exist(char[][] board, String word) {
        
        for(int row = 0; row < board.length; row++){
            for(int col = 0; col < board[row].length; col++){
                if(backtrack(board, word, row, col, 0, new boolean[board.length][board[0].length])){
                    return true;
                }
            }
        }

        return false;
        
    }
}
