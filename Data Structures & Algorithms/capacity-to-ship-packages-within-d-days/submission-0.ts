class Solution {
    /**
     * @param {number[]} weights
     * @param {number} days
     * @return {number}
     */
    shipWithinDays(weights: number[], days: number): number {
       let l = Math.max(...weights);
       let r = weights.reduce((a, b) => a + b, 0);
       let res = r;

       //can ship
       const canShip = (capacity: number): boolean => {
          let daysNeeded = 1;
          let curCapacity = 0;
          for(let w of weights){
            if(curCapacity + w > capacity){
                 daysNeeded ++;
                 curCapacity = 0;
            }
            curCapacity += w;
          }
          return daysNeeded <= days;
       }

       while(l <= r){
         let capacity = Math.floor((l + r) / 2);
         if(canShip(capacity)){
            res = capacity;
            r = capacity - 1;
         }else{
            l = capacity + 1;
         }
       }
       return res;
    }
}
