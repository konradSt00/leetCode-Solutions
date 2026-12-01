function minCostClimbingStairs(cost: number[]): number {
    let result = [cost[0], cost[1]];
    const L = cost.length;
    for(let i = 2; i < L; i ++) {
        result.push(0);
        result[i] = Math.min(result[i-1], result[i-2]) + cost[i];
    }
    return Math.min(result[L-1], result[L-2]);
};