/*
/* Intersection of Two Sorted Arrays

Given two sorted arrays a[] and b[], where each array may contain duplicate elements, return the elements in the intersection of the two arrays in sorted order.

Note: Intersection of two arrays can be defined as the set containing distinct common elements that are present in both of the arrays.

Examples:

Input: a[] = [1, 1, 2, 2, 2, 4], b[] = [2, 2, 4, 4]
Output: [2, 4]
Explanation: Distinct common elements in both the arrays are: 2 and 4.
Input: a[] = [1, 2], b[] = [3, 4]
Output: []
Explanation: No common elements.
Input: a[] = [1, 2, 3], b[] = [1, 2, 3]
Output: [1, 2, 3]
Explanation: All elements are common.
Constraints:
1 ≤ a.size(), b.size() ≤ 105
-109 ≤ a[i], b[i] ≤ 109
*/

function intersection(a, b) {
  // code here

  const result = new Set();
  let i = 0,
    j = 0;

  while (i < a.length && j < b.length) {
    const el1 = a[i];
    const el2 = b[j];

    if (el1 === el2) {
      if (!result.has(el1)) {
        result.add(el1);
      }
      i++;
      j++;
    }

    if (el1 < el2) {
      i++;
    }

    if (el1 > el2) {
      j++;
    }
  }

  return Array.from(result);
}
