class Solution {
    /**
    * @param {number[]} temperatures
    * @return {number[]}
    */
    dailyTemperatures(temperatures) {
        const stack = []
        const result = new Array(temperatures.length).fill(0)
        for (let index = 0; index < temperatures.length; index++) {
            const temp = temperatures[index];
            while(stack.length && stack[stack.length - 1].temp < temp){
                const entry = stack.pop()
                result[entry.index] = index - entry.index
            }
            stack.push({ temp, index })
        }

        return result

    }
}



