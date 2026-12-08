class Solution {
    /**
     * @param {number[]} arr
     * @param {number} k
     * @param {number} x
     * @return {number[]}
     */
    findClosestElements(arr: number[], k: number, x: number): number[] {
         //arr = [2,4,5,8], k = 2, x = 6
         const n = arr.length;
         let l = 0;
         let r = n - k;
         while(l < r){
            let m = Math.floor((l + r) / 2);
            if(x - arr[m] > arr[m + k] - x){
                l = m + 1;
            }else{
                r = m;
            }
         }
         return arr.slice(l, l + k);
    }
}
