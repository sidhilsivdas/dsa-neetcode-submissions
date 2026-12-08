class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
     maxSlidingWindow(nums: number[], k: number): number[] {
    const output: number[] = [];
    const q: number[] = []; // Plain array storing indices

    for (let r = 0; r < nums.length; r++) {
        // Remove smaller elements from the back
        while (q.length && nums[q[q.length - 1]] < nums[r]) {
            q.pop();
        }
        q.push(r);

        // Remove front element if it's outside the window
        if (q[0] <= r - k) {
            q.shift();
        }

        // Record max once window reaches size k
        if (r >= k - 1) {
            output.push(nums[q[0]]);
        }
    }

    return output;
}
}
