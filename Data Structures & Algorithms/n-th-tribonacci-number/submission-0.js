class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    tribonacci(n) {
        //initialize the first 3 array
        let t = [0,1,1];
        //base case
        if(n<3) return t[n];
        for(let i=3;i<n+1; i++){
            let sum = t[0] + t[1] + t[2]
            t[0] = t[1];
            t[1] = t[2];
            t[2] = sum;
        }
        return t[2];
    }
}
