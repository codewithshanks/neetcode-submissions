/* 
    Interview simulation - Thoughts as text for llm:
    all right, so the given question states that there is an array of integers. There's no repetition. And the array is sorted in ascending order. And we have to find the indices for target numbers. There are two target numbers where they sum up to give the actual sum target. So the difference with the previous question is that in previous question, the array was not sorted and we were able to use order of n space complexity extra using our hash maps. So that we can find the index instantly. But the constraint here is that the solution must be order of one space complexity, which means that we might not be able to use a hash map. So the solution lies in the fact that the array is sorted. Since the array is sorted, we don't have to do an extra loop and find the two indices and then which might give us an order of n squared. Instead, we can approach it with a two pointer approach, which means that we can put a start and end pointers. And we check the sum. If the sum is greater than it means we can decrement the index because this is the ascending order array. So we can decrease the index so that we get a sum lesser than the current sum. And likewise, if the sum is low, then we can increment the start index and we'll get a sum which is greater than the current sum. So at a point we will see the sum of two integers will give us the target and we can return the index directly.
*/
class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let start = 0, end = numbers.length - 1;

        while(start < end){
            const sum = numbers[start] + numbers[end]
            if(sum === target){
                return [start + 1, end + 1];
            } else if(sum < target){
                //increase start to increase sum
                start++
            } else {
                //decrease end to decrease sum
                end--
            }
        }   

        return [-1, -1]; /* not possible as per constraints. but added as a safe fallback */
    }
}
