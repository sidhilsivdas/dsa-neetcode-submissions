class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     * nums = [-1,0,2,4,6,8], target = 5
     */
    searchInsert(nums: number[], target: number): number {
       let n = nums.length;
       let l = 0;
       let r = n - 1;
       let res = nums.length;
       while(l <= r){
          let mid = Math.floor((l + r) / 2);
          if(nums[mid] === target){
            return mid;
          }

          if(nums[mid] > target){
            res = mid;
            r = mid - 1;
          }else{
            l = mid + 1;
          }
       }

       return res;

    }
}
