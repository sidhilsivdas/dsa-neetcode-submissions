class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     * [1,1,2,3,4]
     * 0,0, 1
     * 1, 1, 1,
     * 1,2, 1, 2 
     * 2,3, 
     */
    removeDuplicates(nums: number[]): number {
        let n = nums.length;
        let idx = 0;
        for(let i = 0; i < n; i++){
            if((i == 0) || nums[i] !== nums[i - 1]){
               nums[idx++] = nums[i];  
            }
        }
        return idx;
    }
}
