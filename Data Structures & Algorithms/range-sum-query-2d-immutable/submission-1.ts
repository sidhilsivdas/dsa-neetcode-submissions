class NumMatrix {
    private matrix: number[][];
    private sumMat: number[][];

    /**
     * @param {number[][]} hmatrix
     */
    constructor(matrix: number[][]) {
        this.matrix = matrix;
        let rows = this.matrix.length;
        let cols = this.matrix[0].length;
        
        this.sumMat = Array.from({length: rows + 1}, () => Array(cols + 1).fill(0));

        for(let row = 0; row < rows; row ++){
            let prefix = 0;
            for(let col = 0; col < cols; col++){
               prefix = prefix + this.matrix[row][col];
               let above = this.sumMat[row][col + 1];
               this.sumMat[row + 1][col + 1] = prefix + above;
            }
        }

    }

    /**
     * @param {number} row1
     * @param {number} col1
     * @param {number} row2
     * @param {number} col2
     * @return {number}
     * [
     *  [3(0,0),0(0,1),1(0,2),4], 
     *  [5,6(1,2),4,2],
     *  [1,2,0(2,2),1]
     * ] => 1,2 | 2,2 
     */
    sumRegion(row1: number, col1: number, row2: number, col2: number): number {
         row1++;
         col1++;
         row2++;
         col2++;

         let top = this.sumMat[row1 - 1][col2];
         let left = this.sumMat[row2][col1 - 1];
         let topLeft = this.sumMat[row1 - 1][col1 - 1];
         let sum = this.sumMat[row2][col2];
         return sum - top - left + topLeft;
    }
}

/**
 * Your NumMatrix object will be instantiated and called as such:
 * var obj = new NumMatrix(matrix)
 * var param_1 = obj.sumRegion(row1,col1,row2,col2)
 */
