class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let n = prices.length;
        let res = 0;
        let l = 0;
        for(let i = 0; i < n; i++){
            if(prices[i] < prices[l]){
                l = i;
            }
            res = Math.max(res, prices[i] - prices[l]);
        }
        return res;
    }
}
