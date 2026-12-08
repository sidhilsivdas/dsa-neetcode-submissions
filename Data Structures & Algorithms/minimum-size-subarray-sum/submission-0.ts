class Solution {
    /**
     * @param {number} target
     * @param {number[]} nums
     * @return {number}
     * target = 10, nums = [2,1,5,1,5,3]
     * 
     */
    minSubArrayLen(target: number, nums: number[]): number {
        const n = nums.length;
        let l = 0;
        let sum = 0;
        let res = Infinity;
        for(let r = 0; r < n; r++){
            sum += nums[r];
            while(sum >= target){
                res = Math.min(res, r - l + 1);
                sum -= nums[l];
                l++;
            }
        }
        return res === Infinity ? 0 : res ;
    }
}
