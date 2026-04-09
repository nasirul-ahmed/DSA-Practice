/* 
/* Q. Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
/* You may assume that each input would have exactly one solution, and you may not use the same element twice.
/* You can return the answer in any order. 
*/

// two pointers approach and
// takes n(log n) time
function twoSum(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const sum = nums[left] + nums[right];

    if (sum === target) return [left, right];

    if (sum < target) {
      left++;
    } else {
      right--;
    }

    console.log(`left: ${left}, right: ${right}, sum: ${sum}`);
  }
}

// using hash map and takes n time which is better than the above approach
function twoSum2(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const y = target - nums[i];

    if (map.has(y)) return [map.get(y), i];
    else map.set(nums[i], i);
  }
}

console.log(twoSum([2, 7, 9, 11], 9));
console.log(twoSum2([2, 7, 9, 11], 9));
