class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        /* 
            speech as notes:
            So, the obvious naive approach would be to actually find the product of all the numbers which takes order of n and we can simply iterate over the numbers and we can simply use the division operator so that we divide the product by the number so that the remaining product would be attained and that can be returned as the result.
            But the problem would be that if one of the number is zero, then probably it will lead to zero as the product, which means that for other numbers other than zero, we would probably get zero because it would be the proper answer. But when we come to the number zero and then we try to do the same, we would not be able to calculate the product because the product became zero. We want the product of the numbers other than zero. So it's not possible to get the answer. So division operator won't work here.

            So, the next solution that I would think of is to create an entire new array and what we will do is we will run a nested loop and every time we encounter the same index in the inner loop, we will skip multiplying it. Before the second loop starts, we will maintain a product variable and we will continuously multiply it in the second loop and after the second loop is completed, we will replace the product, I mean we will put the product in the same index of the resultant array with the index i. But this requires few things, we take up order of n square as time complexity and the output array costs us O(N) space complexity.
            
            So, as a follow up question that the question actually ask is that can you solve it in order of n times without using division operator. So for that we probably can have a resultant array with pre and post products, meaning that we can maintain two arrays which will have the products on each index so far seen. Let's say for example, for the index i, it would have the product of the numbers from 0 to i minus 1 and similarly for the post products array, the index i would have the product of all numbers after the index i. So if we have these two indexes, we can create another resultant array where we will multiply the pre and post of the index, current index and return the final answer.

            Another optimization that I would be suggesting is that the space complexity of the last solution that we were talking about will take O of n because it will actually take up 3n which means pre-order, post-order products and the output result. So, it is 3n but it consolidates into order of n although we are creating 3 arrays there which is not required. The optimal solution that I think is that we should create one resultant array and that is it. So, instead of having the pre and post product array, we can first calculate the pre product in the resultant array itself and we will iterate from reverse and we will try to calculate the post product during the iteration itself and multiply it to the resultant array which already has the pre product array which would give us the result in the single resultant array itself and we can return it safely.
            So, this way the optimal approach would be taking order of n time for time complexity and order of n time for space complexity.
         */

        const result = new Array(nums.length).fill(1);

        let pre = 1;
        /* calc pre product to result */
        for(let i = 0; i < nums.length; i++){
            result[i] = pre;
            pre *= nums[i];
        }

        let post = 1;
        for(let i = nums.length - 1; i >= 0; i--){
            result[i] *= post;
            post *= nums[i];
        }

        return result;
    }
}
