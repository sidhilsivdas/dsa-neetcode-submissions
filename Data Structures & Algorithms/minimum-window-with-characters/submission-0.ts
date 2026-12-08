class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     * s = "OUZODYXAZV", t = "XYZ"
     */
    minWindow(s: string, t: string): string {
       if(t == '') return '';
       let tCount: { [key: string] : number}  = {};
       let window: { [key: string]  : number} = {};

       for(let c of t){
         tCount[c] = (tCount[c] || 0) + 1;

       }

       const need = Object.keys(tCount).length;
       let have = 0;
       let res = [-1, -1];
       let resCount = Infinity;
       let l = 0;
       for(let r = 0; r < s.length; r++){
         let c = s[r];
         window[c] = (window[c] || 0) + 1;

         if(tCount[c] && window[c] === tCount[c]){
            have++;
         }

         while(have === need){
            if(r - l + 1 < resCount){
               res = [l, r];
               resCount = r - l + 1;
            }
            window[s[l]]--;
            
            if(tCount[s[l]] && window[s[l]] < tCount[s[l]]){
                have--;
            }
            l++

         }

       }

       return resCount === Infinity ? '' : s.slice(res[0], res[1] + 1)




    }
}
