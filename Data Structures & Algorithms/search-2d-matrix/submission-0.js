class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        //step 1 - find the row
        let rowStart = 0, rowEnd = matrix.length - 1;
        let rowIndex = -1;
        while(rowStart <= rowEnd){
            const rowMid = rowStart + Math.floor((rowEnd - rowStart)/2)
            const row = matrix[rowMid];
            if(row[0] <= target && target <= row[row.length - 1]){
                rowIndex = rowMid;
                break;
            } else if(target < row[0]){
                rowEnd = rowMid - 1
            } else {
                rowStart = rowMid + 1
            }
        }

        if(rowIndex === -1){
            return false
        }

        const row = matrix[rowIndex]

        let start = 0, end = row.length - 1;

        while(start <= end){
            const mid = start + Math.floor((end - start)/2)
            if(target === row[mid]){
                return true
            } else if(target < row[mid]){
                end = mid - 1
            } else {
                start = mid + 1
            }
        }

        return false
    }
}
