class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     [1,0,1,2] => [0,0,0] => [1,2,1] => [0,1,1,2]
     [1,0,1,2] => l=0,r=3,i=0 => 
     1) [1,0,1,2], l=0,r=3,i=1
     2) [0,1,1,2], l=1,r=3,i=2
     3) [0,1,1,2], l=1,r=3,i=3
     4) [0,1,1,2], l=1,r=3,i=3

     [1,2,0]
     **/ 
    sortColors(nums: number[]): void {
      let left = 0;
      //const curr = 0;
      let right = nums.length - 1;

      for(let curr = 0; curr<=right; curr++){
         if(nums[curr] == 0){
            [nums[left], nums[curr]] = [nums[curr], nums[left]];
            left++;
         }else if(nums[curr] == 2){
            [nums[right], nums[curr]] = [nums[curr], nums[right]];
            right--;
            curr--;
         }
      }

    }
}
