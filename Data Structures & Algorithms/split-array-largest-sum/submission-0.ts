class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    splitArray(nums: number[], k: number): number {
        const canSplit = (maxSum: number) => {
            let curSum = 0;
            let subArrCount = 1;
            for(let num of nums){
                
                if(curSum + num > maxSum){
                    subArrCount++;
                    curSum = num;
                    if(subArrCount > k){
                        return false;
                    }
                }else{
                   curSum += num;
                }
            }
            return true;
        }
        //Main
        let l = Math.max(...nums);
        let r = nums.reduce((a, val) => a + val, 0);
        let res = r;
        while(l <= r){
            let maxSum = l + Math.floor((r - l) / 2);
            if(canSplit(maxSum)){
                res = maxSum;
                r = maxSum - 1;
            }else{
                l = maxSum + 1;
            }
        }
        return res;
    }
}
