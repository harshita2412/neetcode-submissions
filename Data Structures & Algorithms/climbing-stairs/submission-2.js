class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        //dynamic prg(space optimized)
        //At any step, the number of ways depends only on the previous two      steps. So instead of storing all values in a DP array, we can just keep two variables that represent
        let one =1, two = 1;
        for(let i=0; i<n-1; i++){
            let temp = one;
            one = one + two
            two = temp
        }
        //This is the same Fibonacci idea, but optimized to use constant space.
        return one;
    }
}
