class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let maxBananas = 0
        
        for(const pile of piles){
            maxBananas = Math.max(maxBananas, pile)
        }

        let start = 0, end = maxBananas;
        let result = Infinity;

        const canEatAll = function(rate){
            let timeNeeded = 0;

            for(const pile of piles){
                timeNeeded += Math.ceil(pile/rate)
            }

            return timeNeeded <= h
        }

        while(start <= end){
            const mid = start + Math.floor((end - start)/2);

            if(canEatAll(mid)){
                result = mid;
                end = mid - 1;
            } else {
                start = mid + 1
            }

        }

        return result


    }
}
