class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     * k=0,i=0=>
     */
    removeElement(nums: number[], val: number): number {
       const numsLen: number = nums.length;
       let k:number = 0;
       for(let i = 0; i<numsLen;i++){
         if(nums[i] != val){
            nums[k] = nums[i];
            k++;
         }
       }
       return k;
    }
}
