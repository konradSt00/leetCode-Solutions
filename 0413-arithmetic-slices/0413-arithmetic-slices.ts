function numberOfArithmeticSlices(nums: number[]): number {
    if(nums.length < 3) return 0;
    let result = 0;
    let counter = 0, current = nums[1] - nums[0];
    for(let i = 0; i < nums.length - 1; i ++) {
        if(nums[i + 1] - nums[i] == current) {
            counter ++;
        } else if(counter >= 2) {
            current = nums[i + 1] - nums[i];
            const N = counter + 1;
            result += (N - 2)*(N - 1)/2
            counter = 1;
        } else {
            current = nums[i + 1] - nums[i];
            counter = 1;
        }
    }
    if(counter >= 2) {
        const N = counter + 1;
        result += (N - 2)*(N - 1)/2
    }
    return result;
};