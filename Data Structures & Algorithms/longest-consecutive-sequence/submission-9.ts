class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        //const numsLen: string = nums.length;
        let numsSet = new Set<number>(nums);
        //console.log(numsSet); 
        let res: number = 0;

        if(nums.length == 0) return 0;
        
        for(let num of numsSet){
            if(!numsSet.has(num - 1)){
                let curRes = 1;
                while(numsSet.has(num + curRes)){
                    curRes ++;
                   // num ++;
                }
                if(curRes > res) res = curRes;
            }
            
        }
        return res;
    }
}
