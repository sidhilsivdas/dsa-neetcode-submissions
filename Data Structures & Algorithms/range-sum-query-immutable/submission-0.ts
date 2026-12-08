class NumArray {
    /**
     * @param {number[]} nums
     */
    private sumArr: number[];
    constructor(nums: number[]) {
        this.sumArr = Array(nums.length + 1).fill(0);
        for(let i = 0; i < nums.length; i++){
            let prev = this.sumArr[i];
            this.sumArr[i + 1] = prev + nums[i];
        }
    }

    /**
     * @param {number} left
     * @param {number} right
     * @return {number}
     * [0, 0, 0, 0, 0, 0, 0]
     */
    sumRange(left: number, right: number): number {
      left++;
      right++;
      let sum = this.sumArr[right];
      let leftSum = this.sumArr[left - 1];
      return sum - leftSum;
    }
}
