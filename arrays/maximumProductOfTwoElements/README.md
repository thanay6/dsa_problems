# 1464. Maximum Product of Two Elements in an Array

**LeetCode Problem:** [Maximum Product of Two Elements in an Array](https://leetcode.com/problems/maximum-product-of-two-elements-in-an-array/)

**Difficulty:** Easy

**Topics:** Array, Sorting, Greedy

---

## Problem Statement

Given the array of integers `nums`, choose two different indices `i` and `j` such that:

- `0 <= i, j < nums.length`
- `i != j`

Return the maximum value of:

`(nums[i] - 1) * (nums[j] - 1)`

### Example 1

**Input:**
```javascript
nums = [3, 4, 5, 2]
```

**Output:**
```javascript
12
```

**Explanation:**

Choose `nums[2] = 5` and `nums[1] = 4`.

`(5 - 1) * (4 - 1) = 4 * 3 = 12`

### Example 2

**Input:**
```javascript
nums = [1, 5, 4, 5]
```

**Output:**
```javascript
16
```

**Explanation:**

Choose `nums[1] = 5` and `nums[3] = 5`.

`(5 - 1) * (5 - 1) = 4 * 4 = 16`

### Example 3

**Input:**
```javascript
nums = [3, 7]
```

**Output:**
```javascript
12
```

**Explanation:**

`(7 - 1) * (3 - 1) = 6 * 2 = 12`

---

## Constraints

- `2 <= nums.length <= 500`
- `1 <= nums[i] <= 1000`

---

## Test Cases

```javascript
// Test Case 1 - Basic example
console.log("1 | Expected: 12 | Actual:", maxProduct([3, 4, 5, 2]));

// Test Case 2 - Duplicate maximum elements
console.log("2 | Expected: 16 | Actual:", maxProduct([1, 5, 4, 5]));

// Test Case 3 - Minimum array size
console.log("3 | Expected: 12 | Actual:", maxProduct([3, 7]));

// Test Case 4 - Two equal elements
console.log("4 | Expected: 16 | Actual:", maxProduct([5, 5]));

// Test Case 5 - All elements are equal
console.log("5 | Expected: 9 | Actual:", maxProduct([4, 4, 4, 4]));

// Test Case 6 - All elements are 1
console.log("6 | Expected: 0 | Actual:", maxProduct([1, 1, 1, 1]));

// Test Case 7 - Contains 1 and other elements
console.log("7 | Expected: 0 | Actual:", maxProduct([1, 1, 1, 2]));

// Test Case 8 - Increasing order
console.log("8 | Expected: 56 | Actual:", maxProduct([1, 2, 5, 9]));

// Test Case 9 - Decreasing order
console.log("9 | Expected: 56 | Actual:", maxProduct([9, 5, 2, 1]));

// Test Case 10 - Maximum constraint values
console.log("10 | Expected: 998001 | Actual:", maxProduct([1000, 999]));

// Test Case 11 - Maximum elements at the beginning
console.log("11 | Expected: 72 | Actual:", maxProduct([10, 9, 2, 1]));

// Test Case 12 - Maximum elements at the end
console.log("12 | Expected: 72 | Actual:", maxProduct([1, 2, 9, 10]));
```

---

## Expected Output

```text
1 | Expected: 12
2 | Expected: 16
3 | Expected: 12
4 | Expected: 16
5 | Expected: 9
6 | Expected: 0
7 | Expected: 0
8 | Expected: 32
9 | Expected: 32
10 | Expected: 998001
11 | Expected: 72
12 | Expected: 72
```

---

## Approach

1. Find the two largest elements in the array.
2. Subtract `1` from both elements.
3. Multiply the two results.
4. Return the maximum product.

## Expected Time and Space Complexity

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Sorting | O(n log n) | Depends on sorting implementation |
| Single traversal | O(n) | O(1) |

**Recommended approach:** Single traversal to find the two largest elements without sorting the array.

