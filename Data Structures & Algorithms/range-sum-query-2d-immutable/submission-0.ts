class NumMatrix {
    private matrix: number[][];

    /**
     * @param {number[][]} matrix
     */
    constructor(matrix: number[][]) {
        this.matrix = matrix;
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
         let rows: number = this.matrix.length;
         let cols: number = this.matrix[0].length;
         let sum: number = 0;
         for(let row = 0; row < rows; row ++){
            for(let col = 0; col < cols; col ++){
                if( (row >= row1 && col >= col1) && (row <= row2 && col <=col2)){
                    sum += this.matrix[row][col];
                }
            }
         }
         return sum;
    }
}

/**
 * Your NumMatrix object will be instantiated and called as such:
 * var obj = new NumMatrix(matrix)
 * var param_1 = obj.sumRegion(row1,col1,row2,col2)
 */
