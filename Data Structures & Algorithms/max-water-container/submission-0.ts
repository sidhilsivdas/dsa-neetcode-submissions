class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let n = heights.length;
        let res = 0;
        let l = 0;
        let r = n - 1;
        while(l < r){
            let length = r - l;
            let curWater = Math.min(heights[l], heights[r]) * length;
            res = Math.max(res, curWater);
            if(heights[l] <= heights[r]){
                l++;
            }else{
                r--;
            }
        }
        return res;
    }
}
