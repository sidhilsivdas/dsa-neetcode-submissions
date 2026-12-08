class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums: number[]): number {
        const numsLen: number = nums.length;
        let res = 0;
        let count = 0;
        for(let num of nums){
            if(count == 0){
                res = num;
            }

            if(res !== num){
                count --;
            }else{
                count ++;
            }
        }
        return res;
    }
}
