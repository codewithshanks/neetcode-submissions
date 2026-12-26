class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const n = 9;    //entire board length
        const m = 3;    //sub box length
        const rows = new Map();
        const columns = new Map();
        const cubes = new Map();

        const getCubeIndices = (row, column) => `${Math.floor(row/m)},${Math.floor(column/m)}`

        for(let row = 0; row < n; row++){
            for(let column = 0; column < n; column++){
                const number = board[row][column];
                if(number === '.'){ continue; }

                /* Edge case - first time empty */
                if(!rows.has(row)){
                    rows.set(row, new Set())
                }
                if(!columns.has(column)){
                    columns.set(column, new Set())
                }
                if(!cubes.has(getCubeIndices(row, column))){
                    cubes.set(getCubeIndices(row, column), new Set())
                }

                if(rows.get(row).has(number) || columns.get(column).has(number) || cubes.get(getCubeIndices(row, column)).has(number)){
                    return false;
                }

                rows.get(row).add(number);
                columns.get(column).add(number);
                cubes.get(getCubeIndices(row, column)).add(number)

            }
        }


        

        return true;
    }
    // Variant #1 - single set usage, TC - 3 * N * N = N^2, SC = N
    // isValidSudoku(board) {
    //     const n = 9;    //entire board length
    //     const m = 3;    //sub box length
    //     const set = new Set();

    //     /* check row wise*/
    //     for(let row = 0; row < n; row++){
    //         set.clear();
    //         for(let col = 0; col < n; col++){
    //             const currentNumber = board[row][col];
    //             if(currentNumber === "."){
    //                 continue;
    //             }
    //             if(set.has(currentNumber)){
    //                 return false;
    //             }
    //             set.add(currentNumber);
    //         }
    //     }

    //     /* check column wise */
    //     for(let col = 0; col < n; col++){
    //         set.clear();
    //         for(let row = 0; row < n; row++){
    //             const currentNumber = board[row][col];
    //             if(currentNumber === "."){
    //                 continue;
    //             }
    //             if(set.has(currentNumber)){
    //                 return false;
    //             }
    //             set.add(currentNumber);
    //         }
    //     }

    //     /* check each cube 3x3 */
    //     for(let cubeRow = 0; cubeRow < m; cubeRow++){
    //         for(let cubeCol = 0; cubeCol < m; cubeCol++){
    //             set.clear();
                
    //             for(let row = cubeRow * m; row < (cubeRow * m) + m; row++){
    //                 for(let col = cubeCol * m; col < (cubeCol * m) + m; col++){
    //                     const currentNumber = board[row][col];
    //                     if(currentNumber === "."){
    //                         continue;
    //                     }
    //                     if(set.has(currentNumber)){
    //                         return false;
    //                     }
    //                     set.add(currentNumber);
    //                 }
    //             }

    //         }
    //     }

    //     return true;
    // }
}
