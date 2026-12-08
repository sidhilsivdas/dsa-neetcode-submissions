class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     * 1, 2, 2, 3
     */
    majorityElement(nums: number[]): number[] { 
       let n: number = nums.length;
       let res: number[] = [];
       let num1: number = -1;
       let num2: number = -1;
       let cnt1: number = 0;
       let cnt2: number = 0;
       
       for(let i = 0; i < n; i++){
         if(nums[i] === num1){
            cnt1++;
         }else if(nums[i] === num2){
            cnt2++;
         }else if(cnt1 === 0){
            num1 = nums[i];
            cnt1 = 1;
         }else if(cnt2 === 0){
            num2 = nums[i];
            cnt2 = 1;
         }else{
             cnt1 --;
             cnt2 --;
         }
       }
       
       cnt1 = 0; cnt2 = 0;
       for(let num of nums){
          if(num == num1){
            cnt1++;
          }else if(num == num2){
            cnt2++;
          }
       }

       if(cnt1 > Math.floor(n / 3)) res.push(num1);
       if(cnt2 > Math.floor(n / 3)) res.push(num2);

       return res;

    }
}
