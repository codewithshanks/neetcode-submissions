class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let max_profit = 0;
        let lowest_so_far = prices[0];
        for(let i = 1; i < prices.length; i++){
            max_profit = Math.max(max_profit, prices[i] - lowest_so_far)
            lowest_so_far = Math.min(lowest_so_far, prices[i])
        }
        return max_profit
    }
}
