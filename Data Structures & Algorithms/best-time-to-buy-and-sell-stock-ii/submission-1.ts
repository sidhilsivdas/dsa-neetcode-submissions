class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     * 7, 1, 5, 3, 6, 4
     * l0,r1, res 0
     * l1, r2, res 4
     * l3,r4, res 7
     * l5,r6
     * 
     * 
     * 
     * 
     * 
     * 
     * 
     * 
     *  
     *  
     * 
     */
    maxProfit(prices: number[]): number {
        let pricesLen: number = prices.length;
        if(pricesLen == 1){
            return 0;
        }
        let res = 0;
        let left = 0;
        for(let i = 1; i < pricesLen; i ++){
            //console.log(left, i, res);
            if(prices[left] < prices[i]){
                
                res += (prices[i] - prices[left]);
        

                left = i;
            }else{
                left ++;
            }
            //console.log(left, i, res);
        }
        return res;
    }
}
