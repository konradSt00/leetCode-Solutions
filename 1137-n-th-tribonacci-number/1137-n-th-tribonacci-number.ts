function tribonacci(n: number): number {
const fib = [0, 1, 1, 2];
    for(let i = 4; i <= n; i++) {
        fib.push(fib[i - 1] + fib[i - 2] + fib[i - 3]);
    }
    return fib[n];
};