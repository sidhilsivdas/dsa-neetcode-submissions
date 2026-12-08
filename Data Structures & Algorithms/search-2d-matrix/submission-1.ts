class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        let rows = matrix.length;
        let cols = matrix[0].length;

        //first row position binary search
        let top = 0;
        let bot = rows - 1;
        while(top <= bot){
            let row = Math.floor((top + bot) / 2);
            if(target > matrix[row][cols - 1]){
                top = row + 1;
            } else if(target < matrix[row][0]){
                bot = row - 1;
            }else{
                break;
            }
        }

        //second binary search on row.
        if(!(top <= bot)) return false;

        let row = Math.floor((top + bot) /2);
        let l = 0;
        let r = cols - 1;
        while(l <= r){
            let m = Math.floor((l + r) / 2);
            if(target > matrix[row][m]){
                l = m + 1;
            }else if(target < matrix[row][m]){
                r = m - 1;
            }else{
                return true;
            }
        }

        return false;

    }
}
