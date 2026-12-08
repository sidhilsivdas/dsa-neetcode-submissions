class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     * 1, 2, 2, 3
     */
    majorityElement(nums: number[]): number[] { 
        let n: number = nums.length;
        let res: number[] = [];
        let i: number = 0;
        nums.sort((a, b) => a - b) ;
        while(i < n){
            let j: number = i + 1;
            while(j < n && nums[i] === nums[j]){
                j++
            }
            if(j - i > Math.floor(n / 3)) res.push(nums[i]);
            i = j;
        }
        return res;
    }
}
