class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     * 10**9 is 1 billion or 100 cr
     * 10**5 is one lach=>100,000 (one hundred thousand).
     */
    hasDuplicate(nums: number[]): boolean {
        let numsLen: number = nums.length;
        let uniqNum: Set<number> = new Set();
        for(let i in nums){
            if(uniqNum.has(nums[i])){
                return true;
            }
            uniqNum.add(nums[i]);
        }
        return false;
    }
}
