class TimeMap {
    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key, value, timestamp) {
        const entries = this.keyStore.get(key) || [];
        entries.push({value, timestamp})
        this.keyStore.set(key, entries);
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {
        if(!this.keyStore.has(key)){
            return "";
        }

        const entries = this.keyStore.get(key);

        let start = 0, end = entries.length - 1;
        let result = "";

        while(start <= end){
            const mid = start + Math.floor((end-start)/2)
            const entry = entries[mid];

            if(entry.timestamp <= timestamp){
                result = entry.value;
                start = mid + 1
            } else {
                end = mid - 1
            }

        }

        return result;
    }
}
