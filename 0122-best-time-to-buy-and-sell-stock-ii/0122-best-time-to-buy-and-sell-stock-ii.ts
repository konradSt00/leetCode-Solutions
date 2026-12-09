function maxProfit(prices: number[]): number {
    let result = 0;
    let min = prices[0];
    for(let i = 1 ; i < prices.length; i ++) {
        if(prices[i] < min) {
            min = prices[i];
        } else if(prices[i] > min) {
            result += (prices[i] - min);
            min = prices[i];
        }
    }
    return result;
};