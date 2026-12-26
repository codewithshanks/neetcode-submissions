class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
        let maxArea = 0;
        const visited = new Set()
        const getKey = (row, col) => `${row},${col}`

        const dfs = function(row, col){
            if(row < 0 || row >= grid.length || col < 0 || col >= grid[row].length || 
                grid[row][col] === 0 || visited.has(getKey(row, col))){
                return 0
            }

            visited.add(getKey(row, col))

            // grid[row][col] = 0; //marking visited, could you separate DS like set in case tampering input is restricted

            return 1 + dfs(row + 1, col) + dfs(row - 1, col) + dfs(row, col + 1) + dfs(row, col - 1)
        }

        for(let row = 0; row < grid.length; row++){
            for(let col = 0; col < grid[row].length; col++){
                maxArea = Math.max(maxArea, dfs(row, col))
            }
        }

        return maxArea;
    }
}
