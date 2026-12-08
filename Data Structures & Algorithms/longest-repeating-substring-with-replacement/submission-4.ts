class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     * Input: s = "XYYX", k = 2, output = 4
     * 
     * 
     * 
     */
    characterReplacement(s: string, k: number): number {
        //window length - Max frequent charecter <= k 
        //means we can change more charecters
        const n = s.length;
        let l = 0;
        let maxF = 0;
        let res = 0;
        let charF = new Map<string, number>();
        for(let r = 0; r < n; r++){
            charF.set(s[r], (charF.get(s[r])! || 0) + 1);
            maxF = Math.max(maxF, charF.get(s[r]));
            const windowLength = r - l + 1;
            if(windowLength - maxF > k){
               charF.set(s[l], (charF.get(s[l])! || 0) - 1);
               l++;
            }
            res = Math.max(res, r - l + 1);
        }
        return res;
    }
}
