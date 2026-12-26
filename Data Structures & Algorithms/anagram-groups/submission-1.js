class Solution {
    isPrime(n) {
        for(let i = 2; i <= Math.sqrt(n); i++){
            if(n/i == 0){
                return false
            }
        }
        return true
    }
    
    getPrimes(n){
        let i = 3;
        const result = []
        while(result.length <= n){
            if(this.isPrime(i)){
                result.push(i)
            }
            i++;
        }
        return result
    }

    getCanonicalForm(str){
        // return str.split('').sort((a,b)=>{
        //     return a.localeCompare(b)
        // }).join('')
        let result = 1;
        const primes = this.getPrimes(26)
        
        str.split('').forEach((ch)=>{
            result *= primes[ch.charCodeAt(0) - 'a'.charCodeAt(0)]
        })
        return result
    }
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = {};
        for(const str of strs){
            const canonicalForm = this.getCanonicalForm(str);
            if(map[canonicalForm] == undefined){
                map[canonicalForm] = []
            }
            map[canonicalForm].push(str);
        }

        const result = []

        Object.keys(map).forEach(key => {
            result.push(map[key])
        })

        return result
    }
}
