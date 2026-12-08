class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs: string[]): string {
        let outStr: string = '';
        const strsLen: number = strs.length;
        if(strsLen == 1){
            return strs[0];
        }
        
        const firstStr: string = strs[0];
        const firstStrLen: number = firstStr.length;

        for(let i = 0; i < firstStrLen; i++){
            for(let str of strs){
                if(i == str.length || firstStr[i] != str[i]){
                    return outStr;
                }
            }
            outStr += firstStr[i];
        }

        return outStr;

    }
}
