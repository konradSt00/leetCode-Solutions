
function findTheDifference(s: string, t: string): string {
    const map: Map<string,number> = new Map();
    const length = Math.min(s.length, t.length);
    for(let i = 0 ; i < length; i++) {
        map.set(s[i], (map.get(s[i]) ?? 0) + 1);
        map.set(t[i], (map.get(t[i]) ?? 0) + 1);
    } 
    if(s.length > t.length) {
        map.set(s[length], (map.get(s[length]) ?? 0) + 1);
    } else {
                map.set(t[length], (map.get(t[length]) ?? 0) + 1);

    }
    let result = '';
    map.forEach((v,k) => {
        if(v%2 == 1) result = k
    })
    return result;
};