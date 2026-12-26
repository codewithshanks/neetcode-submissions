/**
 * const PriorityQueue = require('priority-queue-js');
 */

class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @param {number} src
     * @returns {Object}
     */
    shortestPath(n, edges, src) {
        if(n == 0) return {};

        const graph = Array.from({length : n}, () => []);
        const shortestDistances = {};

        for(let i = 0; i < n; i++){
            shortestDistances[i] = Infinity;
        }

        shortestDistances[src] = 0;  //Starting point

        for(const [nodeA, nodeB, distance] of edges){
            graph[nodeA].push({node : nodeB, distance : distance});
        }

        const pq = new PriorityQueue(
            (entry) => {
                return entry.distance
            }
        )

        pq.enqueue({node : src, distance : 0});

        const visited = new Set();

        while(pq.size()){
            const {node, distance} = pq.dequeue();
            visited.add(node);

            for(const neighbor of graph[node]){
                if(visited.has(neighbor.node)) continue;
                const newDistance = distance + neighbor.distance;
                if(shortestDistances[neighbor.node] > newDistance){
                    shortestDistances[neighbor.node] = newDistance
                }
                pq.enqueue({node : neighbor.node, distance : shortestDistances[neighbor.node]});
            }
        }


        // console.log(shortestDistances)
        for(const node in shortestDistances){
            shortestDistances[node] = shortestDistances[node] === Infinity ? -1 : shortestDistances[node]
        }

        return shortestDistances;

        

    }
}
