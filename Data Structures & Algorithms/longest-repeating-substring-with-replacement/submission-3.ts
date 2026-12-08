class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     * Input: s = "XYYX", k = 2, ouput = 4
     * 
     * 
     * 
     */
    characterReplacement(s: string, k: number): number {
        const n = s.length;
        let res = 0;
        let l = 0;
        let mp = new Map<string, number>();
        let maxF = 0;
        for(let r = 0; r < n; r++){
            const length = r - l + 1;
            mp.set(s[r], (mp.get(s[r]) || 0) + 1);
            maxF = Math.max(maxF, mp.get(s[r])!);
            if(length - maxF > k){
                mp.set(s[l], mp.get(s[l])! - 1);
                l++;
            }
            res = Math.max(res, r - l + 1);
        }
        return res;
    }
}
