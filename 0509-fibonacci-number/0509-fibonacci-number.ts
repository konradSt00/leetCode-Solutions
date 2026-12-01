function fib(n: number): number {
    const fib = [0, 1, 1];
    for(let i = 3; i <= n; i++) {
        fib.push(fib[i - 1] + fib[i - 2]);
    }
    return fib[n];
};