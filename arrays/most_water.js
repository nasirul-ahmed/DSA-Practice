/**
 * @param {number[]} height
 * @return {number}
 */
function maxArea(height) {
  let mostWater = 0;
  let left = 0;
  let right = height.length - 1;

  while (left < right) {
    // to find out area we need to find width and height
    const width = right - left;
    const currentHeight = Math.min(height[left], height[right]);

    const area = width * currentHeight;
    mostWater = Math.max(mostWater, area);

    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }
  return mostWater;
}

console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));
