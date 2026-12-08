class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {void} Do not return anything, modify nums in-place instead.
     * [1,2,3,4,5,6,7,8], k = 4
     * 3, 7 [1,2,3,8,5,6,7,4]
     * 2, 6 [1,2,7,8,5,6,3,4]
     * 1, 5 [1,6,7,8,5,2,3,4]
     * 0, 4 [5,6,7,8,1,2,3,4]
     * [1,2,3,4,5,6,7] => [5,6,7,1,2,3,4] k = 3
     * k = 3 % 7 = 3
     * k=3, t=7, i=6 1,2,3,4,5,6,6
     * 1,2,3,4,5,5,6
     * 1,2,3,4,4,5,6
     * 1,2,3,3,4,5,6
     * 1,2,2,3,4,5,6
     * 7,1,2,3,4,5,6 
     * 
     * 
     * 
     * 
     * 
     * 
     */
    rotate(nums: number[], k: number): void {
      let n = nums.length;
      k %= n;
      while(k > 0){
        const t = nums[n - 1];
        for(let i = n-1; i > 0; i--){
            nums[i] = nums[i - 1];
        }
        nums[0] = t;
        k--;
      }
    }
}
