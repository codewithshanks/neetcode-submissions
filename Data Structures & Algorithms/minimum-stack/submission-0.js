class MinStack {
    constructor() {
        this.stack = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        let min = val;
        if(this.stack.length){
            const [topValue, minSoFar] = this.stack[this.stack.length - 1]
            min = Math.min(minSoFar, min)
        }
        this.stack.push([val, min])
    }

    /**
     * @return {void}
     */
    pop() {
        this.stack.pop()
    }

    /**
     * @return {number}
     */
    top() {
        return this.stack.length ? this.stack[this.stack.length - 1][0] : null
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.stack.length ? this.stack[this.stack.length - 1][1] : null
    }
}
