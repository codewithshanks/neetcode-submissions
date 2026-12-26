/* 
    thoughts as text notes:
    alright, so the question is best time to buy and sell stock. So we are given an array of prices. So we have to figure out a way to make a transaction where we can get the best possible profit so far.
    So, a naive approach that we all can do is to have two nested loops. So, we will try to calculate the profit and maintain a global profit. If it's the maximum, if the current one is maximum, we can reduce the global one. So, at the end of two nested iterations, we would get the solution.
    But we can also try to reduce that complexity of order of n squared into order of n with just a single iteration. So let's think of a solution for that, which means at any given index, if we know the least possible pricing seen so far, if we can track the lowest price so far, then we can calculate the profit at each index and update the global maximum profit. At the same time, we can also update the least price seen so far with the current one if it's lower. So if we do this for each index, then probably we will come up with the actual solution.
 */
class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let maxProfit = 0;
        let leastPriceSoFar = prices[0];
        for(const price of prices){
            maxProfit = Math.max(maxProfit, (price - leastPriceSoFar));
            leastPriceSoFar = Math.min(leastPriceSoFar, price)
        }

        return maxProfit;
    }
}
