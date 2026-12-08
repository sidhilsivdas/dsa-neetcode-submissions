class Solution {
    /**
     * @param {number[]} people
     * @param {number} limit
     * @return {number}
     */
    numRescueBoats(people: number[], limit: number): number {
        people.sort((a, b) => a - b); 
        let n = people.length;
        let l = 0;
        let r = n - 1;
        let boats = 0;
        while(l <= r){
            if(people[l] + people[r] <= limit){
                l++;
            }
            r--;
            boats ++;
        }
        return boats;
    }
}
