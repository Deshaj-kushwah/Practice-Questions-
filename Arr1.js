// You are given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
// You may assume that each input would have exactly one solution, and you may not use the same element twice.
// You can return the answer in any order.
//     Input: nums = [2, 7, 11, 15], target = 9
//     Output: [0, 1]
// Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].

function twoSum(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                console.log([i, j]);
            }
        }
    }
} // normal brute force method for doing this and also time complextiy is O(n^2) space com O(1);
twoSum([2, 7, 6, 4, 6, 4], 9);

function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        let result = target - nums[i];
        if (map.has(result)) { return [map.get(result), i]; }
        map.set(nums[i], i);
    }
    return [-1, -1];
} // this is optimized approach for solve this problem time com O(n) space com O(n);
console.log(twoSum([2, 3, 6, 4, 6, 4], 9));