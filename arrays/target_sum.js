/*

Given an array of integers arr[] and an integer target. We need to build an expression out of arr[] by adding one of the symbols '+' or  '-' before each integer in arr[] and then concatenate all the integers. 
For example : if arr[] = [2, 1], you can add a '+' before 2 and a '-' before 1 and concatenate them to build the expression "+2-1".
Return the number of different expressions that can be built, which evaluates to target.

Note : An expression is considered different from another if the placement of '+' and '-' operators differs, even if the resulting value is the same. 

Examples :

Input: arr[] = [1, 1, 1, 1, 1], target = 3
Output: 5
Explanation: There are 5 ways to assign symbols to make the sum of nums be target 3.
-1 + 1 + 1 + 1 + 1 = 3
+1 - 1 + 1 + 1 + 1 = 3
+1 + 1 - 1 + 1 + 1 = 3
+1 + 1 + 1 - 1 + 1 = 3
+1 + 1 + 1 + 1 - 1 = 3
Input: arr[] = [1, 2, 3], target = 2
Output: 1
Explanation: There are 1 way to assign symbols to make the sum of nums be target 2(+1 -2 +3). 
Constraints:
1 ≤ arr.size() ≤ 50
1 ≤ arr[i] ≤ 20
0 ≤ sum(arr) ≤ 1000
-1000 ≤ target ≤ 1000


// we can solve this problem using recurion but it will be exponential time complexity. 
// Instead we used dynamic programming to solve this problem in polynomial time complexity. 
// with time complexity O(n * target)

what we did?

we can say -

Sum(p) - Sum(n) = target
Sum(p) + Sum(n) = totalSum

by adding the above two equations we get -

2 * Sum(p) = target + totalSum
Sum(p) = (target + totalSum) / 2 => this the final formula we use to solve this problem.

*/

function totalWays(nums, target) {
  const sum = nums.reduce((acc, num) => acc + num, 0);

  if (Math.abs(target) > sum || (sum + target) % 2 !== 0) {
    return 0;
  }

  const subsetTarget = (sum + target) / 2;

  const dp = new Array(subsetTarget + 1).fill(0);

  dp[0] = 1;

  for (let num of nums) {
    // Iterate backwards to avoid using the same element twice in the same row
    for (let i = subsetTarget; i >= num; i--) {
      dp[i] += dp[i - num];
    }
  }

  return dp[subsetTarget];
}

/* 
this is the recursive solution which is exponential time complexity and not efficient for large input size.

how it works?

we start with the first index and we have two choices for each number in the array - we can either add it to the current sum or subtract it from the current sum. 
we recursively call the function for both choices and keep track of the current sum. 
when we reach the end of the array, we check if the current sum is equal to the target. If it is, we return 1, otherwise we return 0. 
we then add up all the results from the recursive calls to get the total number of ways to achieve the target sum.
*/
function totalWaysByRecursion(nums, target) {
  const backtrack = (index, currentSum) => {
    if (index === nums.length) {
      return currentSum === target ? 1 : 0;
    }

    const positive = backtrack(index + 1, currentSum + nums[index]);
    const negative = backtrack(index + 1, currentSum - nums[index]);

    return positive + negative;
  };

  return backtrack(0, 0);
}

console.log(totalWays([1, 1, 1, 1, 1], 3)); // Output: 5
console.log(totalWaysByRecursion([1, 1, 1, 1, 1], 3)); // Output: 5
