class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     * 1....n + 1;
     * 1, 2, 3, 4 => 0,1,2,3
     * -1,0,2 => 0, 1, 2 => 4, -4, 2 => 1
     * 10, 14, 15 , 0, 1, 2 => 
     * 4,4,4 => 
     */
    firstMissingPositive(nums: number[]): number {
        let n: number = nums.length;
        for(let i in nums){
            if(nums[i] <= 0 || nums[i]> n){               
               nums[i] = n + 1;
            }
        }

        for(let i in nums){
            const val = Math.abs(nums[i]);
            if(val <= n ){
                const idx = val - 1;
                if(nums[idx] > 0)
                   nums[idx] = -1 * nums[idx];
            }
        }

        for(let i in nums){
            if(nums[i] > 0) return Number(i) + 1;
        }

        return n + 1;
    }
}
