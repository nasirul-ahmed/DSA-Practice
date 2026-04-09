/*
/* 
/*
*/
// arr1.length = m+n
function mergeArrays(arr1, arr2, m, n) {
  let i = m - 1;
  let j = n - 1;
  let k = m + n - 1;

  while (i >= 0 && j >= 0) {
    if (arr1[i] > arr2[j]) {
      arr1[k--] = arr1[i--];
    } else {
      arr1[k--] = arr2[j--];
    }
  }

  // if there are remaining elements in arr2, copy them
  while (j >= 0) {
    arr1[k--] = arr2[j--];
  }

  return arr1;
}

console.log(mergeArrays([1, 2, 3, 0, 0, 0], [2, 5, 6], 3, 3));
