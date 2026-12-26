class ListNode {
    constructor(key, value, prev=null, next=null) {
        this.key = key;
        this.value = value
        this.prev = prev
        this.next = next
    }
}
class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.size = 0;
        this.map = new Map();

        this.listHead = new ListNode(-1,-1);
        this.listTail = new ListNode(-1,-1);

        this.listHead.next = this.listTail
        this.listTail.prev = this.listHead
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        if(!this.map.has(key)){
            return -1
        }
        const node = this.map.get(key)
        
        this.#makeItRecentlyUsed(node)

        return node.value
    }

    #makeItRecentlyUsed(node){
        const prev = node.prev
        const next = node.next

        prev.next = next
        next.prev = prev

        node.prev = this.listTail.prev
        node.next = this.listTail
        
        this.listTail.prev.next = node
        this.listTail.prev = node
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        if(this.map.has(key)){
            const node = this.map.get(key)
            node.value = value
            this.#makeItRecentlyUsed(node);
        } else {
            if(this.capacity === this.size){
                //remove least used at head of list
                const firstNode = this.listHead.next
                this.map.delete(firstNode.key);

                const secondNode = firstNode.next
                this.listHead.next = secondNode
                secondNode.prev = this.listHead
                this.size--
            }

            const lastNode = this.listTail.prev
            const newNode = new ListNode(key, value, lastNode, this.listTail)

            lastNode.next = newNode
            this.listTail.prev = newNode

            this.map.set(key, newNode)
            this.size++
        } 

    }
}