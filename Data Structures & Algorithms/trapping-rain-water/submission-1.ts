class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     * height = [0,2,0,3,1,0,1,3,2,1]
     * min(lem, rm) - h[i]
     * 
     */
    trap(height: number[]): number {
        let res = 0;
        const n = height.length;
        let l = 0;
        let r = n - 1;
        let leftMax = height[l];
        let rightMax = height[r];
        while(l < r){
            if(leftMax < rightMax){
              l++;
              res += Math.max(height[l], leftMax) - height[l];
              leftMax = Math.max(height[l], leftMax);
            }else{
                r--;
                res += Math.max(height[r], rightMax) - height[r];
                rightMax = Math.max(height[r], rightMax);
            }
        }

        return res;
        
    }
}
