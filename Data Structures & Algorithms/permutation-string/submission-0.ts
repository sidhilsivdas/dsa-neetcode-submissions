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
     */
    checkInclusion(s1: string, s2: string): boolean {
        const s1N = s1.length;
        const s2N = s2.length;
        let s1Count: number[] = new Array(26).fill(0); 
        let s2Count: number[] = new Array(26).fill(0); 
        
        if(s1N > s2N) return false;
        
        for(let i = 0; i < s1N; i++){
           s1Count[s1.charCodeAt(i) - 97]++;
           s2Count[s2.charCodeAt(i) -97]++;
        }

        let matches: number = 0;
        for(let i = 0; i < 26; i++){
            if(s1Count[i] === s2Count[i]) matches++;
        }

        let l = 0;
        for(let r = s1N; r < s2N; r++){
            if(matches === 26) return true;

            let index = s2.charCodeAt(r) - 97;
            s2Count[index]++;
            if(s2Count[index] == s1Count[index]){
                matches ++;
            }else if(s1Count[index] + 1 == s2Count[index]){
                matches--
            }

            //left slide
            index = s2.charCodeAt(l) -  97;
            s2Count[index]--;
            if(s2Count[index] === s1Count[index]){
                matches++
            }else if(s1Count[index] - 1 === s2Count[index]){
               matches--;
            }

            l++;

        }

        return matches === 26;

    }
}
