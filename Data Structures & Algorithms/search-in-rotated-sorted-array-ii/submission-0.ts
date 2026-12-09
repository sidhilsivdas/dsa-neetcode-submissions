class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {boolean}
     * 1,2,3,4,5,6
     * 6,1,2,3,4,5
     * 5,6,1,2,3,4
     * 4,5,6,1,2,3
     */
    search(nums: number[], target: number): boolean {
        let l = 0;
        let r = nums.length - 1;
        while(l <= r){
            let m = Math.floor(l + (r - l) / 2);
            if(target == nums[m]) return true;
            if(nums[l] < nums[m]){
               if(target >= nums[l] && target < nums[m]){
                  r = m - 1;
               }else{
                 l = m + 1;
               }
            }else if(nums[l] > nums[m]){
                 if(target > nums[m] && target <= nums[r]){
                  l = m + 1;
               }else{
                 r = m - 1;
               }
            }else{
                l++;
            }
        }

        return false;

    }
}
