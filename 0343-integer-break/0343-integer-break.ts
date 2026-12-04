function integerBreak(n: number): number {
    if(n == 2) return 1;
    if(n == 3) return 2;
    if( n==4 ) return 4;
    if( n == 5) return 6;
   let div = Math.floor(n/3);
   const mod = n%3;
   let rest = 0;
   if(mod > 0) {
    div -= 1;
    rest = 3 + mod;

    return Math.pow(3, div) * integerBreak(rest);
   }
   return Math.pow(3, div);
};