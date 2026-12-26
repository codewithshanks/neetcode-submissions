class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        let cars = new Array(speed.length)
        
        for(let i = 0; i < speed.length; i++){
            cars[i] = {pos : position[i], time : (target - position[i])/speed[i]}
        }

        cars = cars.sort((a,b)=> b.pos - a.pos)

        const fleets = []

        for(const car of cars){
            if(fleets.length === 0){
                fleets.push(car)
            } else {
                const lastCar = fleets[fleets.length - 1]
                if(car.time > lastCar.time){
                    fleets.push(car)
                }
                //else ignore as it gets blocked by last car
            }
        }

        return fleets.length


    }
}
