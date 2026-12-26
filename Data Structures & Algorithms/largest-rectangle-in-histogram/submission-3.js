class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights) {
        const stack = [];
        let maxArea = 0;

        for(let i = 0; i < heights.length; i++){
            const height = heights[i];
            if(stack.length === 0 || stack[stack.length - 1].height <= height){
                stack.push({height, index : i});
                maxArea = Math.max(height, maxArea);
            } else {
                let possibleIndex = i;  //left most possible index to be extended for current height
                while(stack.length && stack[stack.length - 1].height > height){
                    const lastEntry = stack.pop();
                    maxArea = Math.max(maxArea, ((i - lastEntry.index) * lastEntry.height ))
                    possibleIndex = lastEntry.index;
                }
                stack.push({height, index : possibleIndex})
            }
        }

        const right = (heights.length - 1)
        for(let i = 0; i < stack.length; i++){
            const entry = stack[i]
            const area = (right - entry.index + 1) * entry.height
            maxArea = Math.max(maxArea, area)
        }   

        return maxArea


    }
}
