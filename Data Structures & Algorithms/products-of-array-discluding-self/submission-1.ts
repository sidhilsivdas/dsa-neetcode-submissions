class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     * 1, 2, 4, 6
     * 1, 1, 1
     * 1, 1, 1
     * 1, 2, 2
     * 2, 4, 8 +> 1, 1, 2, 8
     * 
     * 1, 1, 1
     * 1, 6, 6
     * 6, 4, 24
     * 24, 2, 48 => 48, 24, 6, 1
     * 
     * 48, 24, 12, 8
     * 
     * 
     * 
     *  
     */
    productExceptSelf(nums: number[]): number[] {
        const numsLen: number = nums.length;
        let resArr: number[] = new Array(numsLen);
        let prefArr: number[] = new Array(numsLen);
        let suffArr: number[] = new Array(numsLen);

        let curProd: number = 1;
        let prevNum: number = 1;
        for(let i in nums){
           curProd = curProd * prevNum;
           prevNum = nums[i];
           prefArr[i] = curProd;
        }

        curProd = 1;
        prevNum = 1;
        for(let i = numsLen - 1; i >= 0; i--){
           curProd = curProd * prevNum;
           prevNum = nums[i];
           suffArr[i] = curProd;
        }

        for(let i in nums){
            resArr[i] = prefArr[i] * suffArr[i];
        }

        //console.log(prefArr, suffArr, resArr);

        return resArr;

    }
}
