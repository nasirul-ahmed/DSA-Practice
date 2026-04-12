/*
A Toeplitz matrix (also known as a diagonal-constant matrix) is a matrix in which every descending diagonal from left to right contains the same element.

Given a rectangular matrix mat, determine whether it is a Toeplitz matrix or not.

true if the matrix is a Toeplitz matrix
false otherwise
*/

function isToeplitz(mat) {
  // code here
  const m = mat.length;
  const n = mat[0].length;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (i !== 0 && j !== 0 && mat[i][j] !== mat[i - 1][j - 1]) {
        return false;
      }
    }
  }

  // we can start from 1 because we are comparing with previous element and
  // there is no previous element for the first row and first column
  //   for (let i = 1; i < m; i++) {
  //     for (let j = 1; j < n; j++) {
  //       if (mat[i][j] !== mat[i - 1][j - 1]) {
  //         return false;
  //       }
  //     }
  //   }

  return true;
}

console.log(
  isToeplitz([
    [1, 2, 3],
    [5, 1, 2],
    [9, 5, 1],
  ]),
);
