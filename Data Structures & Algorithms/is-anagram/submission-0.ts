class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     * 
     */
    isAnagram(s: string, t: string): boolean {
       
       let sLen: number = s.length;
       let tLen: number = t.length;
       let sMap: Map<string, number> = new Map();
       let tMap: Map<string, number> = new Map();

       if(sLen != tLen){
         return false;
       }
       
       for(let i = 0; i<sLen; i++){
         const sEl: string = s[i];
         const tEl: string = t[i];
         sMap.set(sEl, (sMap.get(sEl) ?? 0) + 1);
         tMap.set(tEl, (tMap.get(tEl) ?? 0) + 1)
       }

       for(let el of s){
         if(sMap.get(el) != tMap.get(el)) return false;
       }
      
       return true;

    }
}
