class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     * [1,2,2,3,3,3,4,4], k = 2
     * {
     *   1:1, 2:2,3:3, 4:2
     * }
     * [[],[1],[2,4],[3],[],[],[]]
     */
    topKFrequent(nums: number[], k: number): number[] {
        
        let res: number[] = [];
        let count: {[key: number]: number} = {};
        let freq: number[][] = Array.from({length: nums.length + 1}, () => []);

        for(let num of nums){
            count[num] = (count[num] || 0) + 1;
        }

        for(let [num, val] of Object.entries(count)){
            freq[val].push(parseInt(num));
        }

        for(let i = freq.length - 1; i > 0; i--){
            for(let n of freq[i]){
                res.push(n);
                if(res.length == k){
                    return res;
                }
            }
        }

        return res;

    }
}
