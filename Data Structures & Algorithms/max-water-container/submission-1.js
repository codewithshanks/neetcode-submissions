/* Alright, so the kind of problem is container that was swapped up and we are given heights of bar at its position and we should return the maximum amount of water that can be stored. So first we will try to find the logic behind the area between two bars. Let's say we choose the bar 0 and the last bar 7 from the first example. Now if we see the width is last index minus the first index into the maximum amount that it can hold that's height. So the problem here is we have to find the height. So the height is nothing but the minimum of these two, right, because we can only pour in water to the minimum point where it can hold. Area is equal to width times height. So width is end minus start into height, which is the minimum of height of start and height of end.
All right. So the nice solution that I can think of is to use an extra loop. We can iterate over all the pairs and meeting a global maximum. And if the current area is greater than global maximum, we can replace it with the global maximum. But this takes the time complexity of n square, although not much space complexity additionally is needed. But this is a naive approach. We need two loops to do that. But we will try to do that using just a single loop using two pointers approach.
If we can know the lift most or the most highest point in the lift and right side of an index, then we can calculate the max area instantly, which means that we have to construct two arrays. One shows the maximum height seen from the left and one array the content maximum height from the right for every index. So after constructing this, we will iterate from 0 to n minus 1 and we'll maintain the global maximum area with each iteration, then we should be able to compute the result.
But another possible solution would be to just use a two pointer approach without any additional space complexity like before we need O of n space complexity as we create two separate arrays to store the maximum height seen so far from the left and right. here we just skip them.So, we'll keep a pointer at view and the last index. We'll try to calculate the current area. We'll update global maximum if the current one is greater. Now comes the part where we should be careful about which pointer should we move. Should we move both pointers or should we just choose one pointer to move? I guess we should move the one pointer that is low because it doesn't make sense to move the larger or the more height bar because hypothetically let's see if we see another one which is of greater height from the other side So, we'll move the lower height index towards the other one. So, that's kind of the iteration logic.
 */
class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let maxArea = 0;

        let start = 0, end = heights.length - 1

        while(start < end){
            const width = end - start;
            const height = Math.min(heights[start], heights[end]);

            const area = width * height;
            maxArea = Math.max(maxArea, area)
            if (heights[start] < heights[end]){
                start++;
            } else {
                end--;
            }  
        }

        return maxArea;

        
    }
}
