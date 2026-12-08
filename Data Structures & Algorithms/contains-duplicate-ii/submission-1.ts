class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     * [1,2,3,1], k = 3
     * l0,r0, 0, {1}
     * l0,r1, 1, {1, 2}
     * l0,r2, 2, {1, 2, 3}
     * l0,r3, 3, {1,2,3,1}
     */
    containsNearbyDuplicate(nums: number[], k: number): boolean {
       const n = nums.length;
       let window = new Set<number>();
       let l = 0;
       
       for(let r = 0; r < n; r++){
         if(r - l > k){
            window.delete(nums[l]);
            l++;
         }
         if(window.has(nums[r])) return true;
         window.add(nums[r]);
       }
       
       return false;
    }
}
