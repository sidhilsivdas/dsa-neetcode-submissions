class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     * 2, 3, 4  , 6
     * 0, 
     * [1,2,3,4]  3
     * 0, 3 , 5
     * 0, 2 , 4
     * 0, 1, 3
     * 
     * 
     *  
     */
    twoSum(numbers: number[], target: number): number[] {
        let n = numbers.length;
        let left = 0;
        let right = n - 1;
        while(left < right){
            const t = numbers[left] + numbers[right];
            if(t > target){
                right --;
            }else if(t < target){
                left ++;
            }else{
                return [left + 1, right + 1];
            }
        }
        return [];
    }
}
