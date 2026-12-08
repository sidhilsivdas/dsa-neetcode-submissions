class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        const n: number = nums.length;
        let res: number[][] = [];
        nums.sort((a, b) => a - b);
        for(let i = 0; i < n; i++){
            if(nums[i] > 0) break;
            if(i > 0 && nums[i] === nums[i - 1]) continue;
            let l = i + 1;
            let r = n - 1;

            while(l < r){
                let sum = nums[i] + nums[l] + nums[r];
                if(sum < 0){
                    l++;
                }else if(sum > 0){
                   r--;
                }else{                   
                   res.push([nums[i], nums[l], nums[r]]);
                   l++;
                   r--;
                   while(l < r && nums[l] == nums[l - 1]){
                     l++;
                   }
                }
            }


        }
        return res;
    }
}
