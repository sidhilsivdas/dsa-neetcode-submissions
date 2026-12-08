class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        let res: number = -1;
        let n:number = nums.length;
        let l = 0;
        let r = n - 1;
        while(l <= r){
            const mid = Math.floor((l + r) / 2);
            if(target > nums[mid]){
                l = mid + 1;
            }else if(target < nums[mid]){
                r = mid - 1;
            }else{
                return mid
            }
        }
        return res;
    }
}
