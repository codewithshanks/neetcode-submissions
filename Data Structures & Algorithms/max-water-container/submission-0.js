class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let left = 0, right = heights.length - 1;
        let maxArea = 0;
        while(left < right){
            let min = Math.min(heights[left], heights[right])
            maxArea = Math.max(maxArea, min * (right - left))
            if(heights[left] < heights[right]){
                left++
            } else {
                right--
            }
        }
        return maxArea;
    }
}
