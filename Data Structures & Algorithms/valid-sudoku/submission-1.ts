class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        let rowMap = new Map<number, Set<string>>();
        let colMap = new Map<number, Set<string>>();
        let sqrMap = new Map<string, Set<string>>();

        for(let row = 0; row < 9; row++){
            for(let col = 0; col < 9; col ++){
                if(board[row][col] === '.') continue;
                let sqrHash: string = `${Math.floor(row / 3)}-${Math.floor(col / 3)}`;
                if( (rowMap.get(row) && rowMap.get(row)!.has(board[row][col])) 
                 || (colMap.get(col) && colMap.get(col)!.has(board[row][col]))
                 || (sqrMap.get(sqrHash) && sqrMap.get(sqrHash)!.has(board[row][col]))
                ){
                    return false;
                }
               
                if(!rowMap.has(row)) rowMap.set(row, new Set());
                if(!colMap.has(col)) colMap.set(col, new Set());
                if(!sqrMap.has(sqrHash)) sqrMap.set(sqrHash, new Set());

                rowMap.get(row)!.add(board[row][col]);
                colMap.get(col)!.add(board[row][col]);
                sqrMap.get(sqrHash)!.add(board[row][col]);


            }
        }

        return true;
    }
}
