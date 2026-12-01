function fib(n: number): number {
    const fib = [0, 1, 1, 2, 3, 5, 8];
    for(let i = 7; i <= n; i++) {
        fib.push(fib[i - 1] + fib[i - 2]);
    }
    return fib[n];
};