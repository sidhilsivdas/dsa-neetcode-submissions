class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     * 0, 4=>1
     * 1,5=>4
     */
    getConcatenation(nums: number[]): number[] {
       let arrLen: number = nums.length;
       let retArr: number[] = [];
       for(let i=0; i<(2*arrLen); i++){
         retArr.push(nums[i % arrLen]);
       }
       return retArr;
    }
}
