function genRes(n: number): string {
    if(n%3 == 0 && n%5 == 0) return "FizzBuzz";
    else if(n%3 == 0) return "Fizz";
    else if(n%5 == 0) return "Buzz";
    return n.toString()
}

function fizzBuzz(n: number): string[] {
    const result = [];
    for(let i = 1; i <= n; i ++) {
        result.push(genRes(i))
    }
    return result;
};