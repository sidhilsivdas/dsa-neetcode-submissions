class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     * s = "OUZODYXAZV", t = "XYZ"
     */
    minWindow(s: string, t: string): string {
      if(t === '') return '';
      let window: { [key: string]: number} = {};
      let tCount: { [key: string]: number } = {};

      for(let c of t){
         tCount[c] = (tCount[c] || 0) + 1;
      }

      const have = Object.keys(tCount).length;
      let need = 0;
      let res = [-1, -1];
      let resCount = Infinity;
      let l = 0 ;

      for(let r = 0; r < s.length; r++){
        const c = s[r];
        window[c] = (window[c] || 0) + 1;
        if(tCount[c] && window[c] === tCount[c]){
            need++;
        }
        while(need === have){
            if(r - l + 1 < resCount){
                resCount = r - l + 1;
                res = [l, r];
            }
            window[s[l]]--;
            if(tCount[s[l]] && window[s[l]] < tCount[s[l]]){
                need--;
            }
            l++;
        }

      } 
      
      return resCount === Infinity ? '': s.slice(res[0], res[1] + 1);

    }
}
