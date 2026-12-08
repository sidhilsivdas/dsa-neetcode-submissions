class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * 
     * @return {boolean}
     * Input: s1 = "ba", s2 = "dcab"
     * s1c=[1,1,0, 0]
     * s2c=[1,1,0,0]
     * matches = 22
     * m=4, 
     * a,b,c | b,a,x,y,z,a,b,c
     */
    checkInclusion(s1: string, s2: string): boolean {
       const s1N = s1.length;
       const s2N = s2.length;
       let matches = 0;
       let s1C = new Array(26).fill(0);
       let s2C = new Array(26).fill(0);

       if(s2C > s1C) return false;

       for(let i = 0; i < s1N; i++){
         s1C[s1.charCodeAt(i) - 97] ++;
         s2C[s2.charCodeAt(i) - 97] ++;

       }

       for(let i = 0; i < 26; i++){
          if(s1C[i] === s2C[i]) matches++;
       }

       let l = 0;
       for(let r = s1N; r < s2N; r++){
         if(matches === 26) return true;
         
         let index = s2.charCodeAt(r) - 97;
         s2C[index]++;
         if(s2C[index] === s1C[index]){
            matches++;
         }else if(s1C[index] + 1 === s2C[index]){
            matches--;
         }


         index = s2.charCodeAt(l) - 97;
         s2C[index]--;
         if(s2C[index] === s1C[index]){
            matches++;
         }else if(s1C[index] - 1 === s2C[index]){
            matches--;
         }
         l++;

       }

       return matches === 26;

    }
}
