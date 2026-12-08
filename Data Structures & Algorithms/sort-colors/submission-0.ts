class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     [1,0,1,2] => [0,0,0] => [1,2,1] => [0,1,1,2]
     **/ 
    sortColors(nums: number[]): void {
       const numsLen: number = nums.length;
       let counterArr: number[] = new Array(3).fill(0);
       for(let num of nums){
         counterArr[num]++;
       }

       let index = 0;
       for(let i = 0; i<3;i++){
            for(let j=0;j<counterArr[i]; j++){
                nums[index++] = i;
            }
       }
       //return nums;
    }
}
