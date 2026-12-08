class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {string}
     */
    mergeAlternately(word1: string, word2: string): string {
        let res: string = '';
        let i = 0;
        while(i < word1.length){
           res += word1[i] + (i < word2.length ? word2[i] : "");
           i++;
        }

        while(i < word2.length){
           res += word2[i];
           i++;
        }

        return res;
    }
}
