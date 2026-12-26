/* 
alright, so the problem here that is being stated is trapping rainwater. So we are given an array of non-negative integers. So it could be zero and it could be positive and each represents the height of the bar at the index that is and the width of one. Okay. So written the maximum area of water that can be trapped in between bars, let's say if the bars are 3, 1, 2, that means around one unit of water can be saved there because the first one is 3, the last one is 2 and the middle one is 1 means that water can be stored in the second bar and the maximum amount of water can be the minimum of the two sides. So the minimum of the two sides, so that is 2 because the maximum one, the left is 3 and the maximum of the right is 2. So we are going to take 2 and now since the bar, current bar has the height of 1, it means that 2 minus 1 gives us 1. So one unit of water can be saved at index 1 that is the second bar. Right. Now let's think of the solution.
So, thinking about the solution, as we already know, we have to know what is the maximum of left and maximum of right and we have to take the minimum out of them and subtract it with the current bar height that will give us the unit of water that can be stored in the current bar. So, to know the maximum scene so far from the left and right, we can think about creating an array which stores the maximum of left scene so far and maximum of right scene so far and when we are at an index, we can see the values from those two arrays for the same index and we will calculate the units needed. So, that is kind of a solution that I can think of. So, the time complexity of that would give us O of n because we iterate the array three times so it is 3n and the overall time complexity is just n but the space complexity is also n because we are storing two arrays with maximum height scene so far from left and right. So, space complexity is O of n.
So, but the optimal solution that the interviewer is asking is for an order of n time complexity, but without any additional space. So, I kind of remember the optimal solution. So, it's the two-pointer approach where we have two pointers on the starting and end index at first. And also we'll place an iterating index at the beginning of the array. So, what we are trying to do here is we will calculate the max left and max right using those start and end index or left and right index. And we'll have an iterator called index which will be placed at zero. Now, what we can do is we will calculate the units of water that can be trapped for the index using the formula like the minimum of max left and max right multiplied by the, not multiplied, finding the difference between the current height, current index height and the minimum of max left and max right. Now, once we do that, we get the unit that can be trapped. So, we will add it up to result variable. Now, we'll move the index to the next one, but now the important part, should we move the max left or max right? I mean, should we move the left pointer or right pointer? The solution would be obvious because we are trying to maximize as much water that can be collected. So, there is no point in having a minimum max left or minimum max right, which means we have to move the pointer which is of lesser height. So, let's say if max left is lower than max right, keep the max right there itself. I mean, keep the right pointer there itself and move the left pointer to the next index. So now, we will have another new height, which could be more than the max left or max right. But we shouldn't update the max left or max right. We will just move the left and right pointers. That's the kind of solution that I can come up with right now, but let's dry run after coding it up.
 */
class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let trappedRain = 0;
        
        const n = height.length;
        let index = 0, left = 0, right = n-1, maxLeft = 0, maxRight = 0;

        while(index < n){
            const currentHeight = height[index];

            maxLeft = Math.max(maxLeft, height[left])
            maxRight = Math.max(maxRight, height[right])
            trappedRain += Math.min(maxLeft, maxRight) - currentHeight; //-ve not possible , bcuz we calculate maxLeft already, so if index is max, left is also max, so its 0.

            if(maxLeft < maxRight){
                left++
            } else {
                right--
            }

            index++;
        }

        return trappedRain;
    }
}
