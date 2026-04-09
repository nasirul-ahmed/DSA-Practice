/*
/* Remove duplicates from a sorted array
/*
*/

// time complexity is O(n) and space complexity is O(1)
function removeDuplicates(nums) {
  let uniqueIndex = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== nums[uniqueIndex]) {
      uniqueIndex++;
      nums[uniqueIndex] = nums[i];
    }
  }

  return uniqueIndex + 1;
}

// this solution works for unsorted array as well - O(n) Time and O(n) Space
function removeDuplicates2(nums) {
  const map = new Set();
  let index = 0;

  for (let i = 0; i < nums.length; i++) {
    if (!map.has(nums[i])) {
      map.add(nums[i]);
      nums[index++] = nums[i];
    }
  }
  return index;
}

console.log(removeDuplicates2([1, 1, 2])); // Output: 2
console.log(removeDuplicates2([0, 0, 1, 1, 1, 2, 2, 3, 3, 4])); // Output: 5
