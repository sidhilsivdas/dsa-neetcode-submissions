class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     * 2, -1, 1, 2   k=2
     * {0:1} 
     * 2, 2, 1, {2:0}, 
     * -1, 1, 2, {1:2}
     * 1, 2, 3, {}
     * 2, 4, 4, {4:3}
     *  
     */
    subarraySum(nums: number[], k: number): number {
       let res = 0;
       let preMap = new Map<number, number>()
       preMap.set(0, 1);
       let preSum: number = 0;

       for(let i in nums){
         preSum += nums[i];
         let diff: number = preSum - k;
         res += preMap.get(diff) || 0;
         preMap.set(preSum, (preMap.get(preSum) || 0) + 1);
       }
    return res;
    }

}
