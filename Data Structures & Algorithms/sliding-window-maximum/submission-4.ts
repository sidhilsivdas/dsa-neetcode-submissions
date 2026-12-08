class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     * 
     */
     maxSlidingWindow(nums: number[], k: number): number[] {
         let res: number[] = [];
         let q: number[] = [];
         let n: number = nums.length;
         let l = 0;
         for(let r = 0;r < n; r++){
            while(q.length && nums[r] >= nums[q[q.length - 1]]){
                q.pop();
            }
            q.push(r);
            if(q[0] <= r - k){
                q.shift();
            }

            if(r >= k - 1){
                res.push(nums[q[0]]);
                l++;
            }
         
         }


         return res;
     }
}
