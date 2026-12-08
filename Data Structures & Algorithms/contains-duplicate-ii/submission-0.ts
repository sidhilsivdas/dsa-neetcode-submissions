class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums: number[], k: number): boolean {
        const n = nums.length;
        let map = new Map<number, number>();
        for(let i = 0; i < n; i++){
            if(map.has(nums[i]) && (i - map.get(nums[i])) <= k){
               return true;
            }
            map.set(nums[i], i);
        }
        return false;
    }
}
