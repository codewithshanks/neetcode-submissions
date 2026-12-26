class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const rows = {}, cols = {}, cubes = {};
        for(let i = 0; i < board.length; i++){
            for(let j = 0; j < board[i].length; j++){
                const row = i, col = j, cube = Math.floor(i/3) + ':' + Math.floor(j/3), number = board[row][col];
                if(number == '.'){
                    continue;
                }
                if(rows[row] == undefined){rows[row] = new Set()}
                if(cols[col] == undefined){cols[col] = new Set()}
                if(cubes[cube] == undefined){cubes[cube] = new Set()}

                if(rows[row].has(number) || cols[col].has(number) || cubes[cube].has(number)){
                    return false;
                }
                rows[row].add(number);
                cols[col].add(number);
                cubes[cube].add(number);
            }
        }
        return true;
    }
}
