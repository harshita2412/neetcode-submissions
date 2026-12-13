class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost) {
        //DP(space optimized)
        //solve subproblems first, then solve the original problem
        //only need the minimum cost of the next one or two steps.

        //Start from the third-last step and move backwards.
        for( let i=cost.length -3; i>=0; i-- ){
            cost[i]+= Math.min(cost[i+1], cost[i+2])
        }
        return Math.min(cost[0], cost[1])

    }
}
