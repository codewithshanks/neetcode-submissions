class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const n = 9;    //entire board length
        const m = 3;    //sub box length
        const set = new Set();

        /* check row wise*/
        for(let row = 0; row < n; row++){
            set.clear();
            for(let col = 0; col < n; col++){
                const currentNumber = board[row][col];
                if(currentNumber === "."){
                    continue;
                }
                if(set.has(currentNumber)){
                    return false;
                }
                set.add(currentNumber);
            }
        }

        /* check column wise */
        for(let col = 0; col < n; col++){
            set.clear();
            for(let row = 0; row < n; row++){
                const currentNumber = board[row][col];
                if(currentNumber === "."){
                    continue;
                }
                if(set.has(currentNumber)){
                    return false;
                }
                set.add(currentNumber);
            }
        }

        /* check each cube 3x3 */
        for(let cubeRow = 0; cubeRow < m; cubeRow++){
            for(let cubeCol = 0; cubeCol < m; cubeCol++){
                set.clear();
                
                for(let row = cubeRow * m; row < (cubeRow * m) + m; row++){
                    for(let col = cubeCol * m; col < (cubeCol * m) + m; col++){
                        const currentNumber = board[row][col];
                        if(currentNumber === "."){
                            continue;
                        }
                        if(set.has(currentNumber)){
                            return false;
                        }
                        set.add(currentNumber);
                    }
                }

            }
        }

        return true;
    }
}
