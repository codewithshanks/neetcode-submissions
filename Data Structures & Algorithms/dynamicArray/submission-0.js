class DynamicArray {
    /**
     * @constructor
     * @param {number} capacity
     */
    constructor(capacity) {
        this.array = new Array(capacity);
        this.capacity = capacity;
        this.lastIndex = -1;
    }

    /**
     * @param {number} i
     * @returns {number}
     */
    get(i) {
        return this.array[i];
    }

    /**
     * @param {number} i
     * @param {number} n
     * @returns {void}
     */
    set(i, n) {
        this.array[i] = n;
    }

    /**
     * @param {number} n
     * @returns {void}
     */
    pushback(n) {
        this.lastIndex++;
        if(this.lastIndex == this.capacity){
            this.resize();
        }
        this.array[this.lastIndex] = n;
    }

    /**
     * @returns {number}
     */
    popback() {
        const element = this.array[this.lastIndex]
        this.array[this.lastIndex] = undefined;
        this.lastIndex--;
        return element;
    }

    /**
     * @returns {void}
     */
    resize() {
        this.capacity *= 2;
        const newArray = new Array(this.capacity);
        for(let index = 0; index <= this.lastIndex; index++){
            newArray[index] = this.array[index];
        }
        this.array = newArray;
    }

    /**
     * @returns {number}
     */
    getSize() {
        return this.lastIndex + 1;
    }

    /**
     * @returns {number}
     */
    getCapacity() {
        return this.capacity;
    }
}
