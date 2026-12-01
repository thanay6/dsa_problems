# 35. Search Insert Position

**LeetCode Problem:** [Search Insert Position](https://leetcode.com/problems/search-insert-position/)

**Difficulty:** Easy

**Topics:** Array, Binary Search

---

## Problem Statement

Given a sorted array of distinct integers and a target value, return the index if the target is found.

If not, return the index where it would be if it were inserted in order.

You must write an algorithm with **O(log n)** runtime complexity.

### Example 1

**Input:**
```javascript
nums = [1, 3, 5, 6]
target = 5
```

**Output:**
```javascript
2
```

**Explanation:** Target 5 exists at index 2.

### Example 2

**Input:**
```javascript
nums = [1, 3, 5, 6]
target = 2
```

**Output:**
```javascript
1
```

**Explanation:** Target 2 should be inserted at index 1.

### Example 3

**Input:**
```javascript
nums = [1, 3, 5, 6]
target = 7
```

**Output:**
```javascript
4
```

**Explanation:** Target 7 should be inserted at the end of the array.

---

## Constraints

- `1 <= nums.length <= 10^4`
- `-10^4 <= nums[i] <= 10^4`
- `nums` contains distinct values sorted in ascending order.
- `-10^4 <= target <= 10^4`

**Follow-up:** Can you write an algorithm with O(log n) runtime complexity?

---

## Test Cases

```javascript
// Test Case 1 - Target exists in the middle
console.log("1 | Expected: 2 | Actual:", searchInsert([1, 3, 5, 6], 5));

// Test Case 2 - Target needs to be inserted in the middle
console.log("2 | Expected: 1 | Actual:", searchInsert([1, 3, 5, 6], 2));

// Test Case 3 - Target greater than all elements
console.log("3 | Expected: 4 | Actual:", searchInsert([1, 3, 5, 6], 7));

// Test Case 4 - Target smaller than all elements
console.log("4 | Expected: 0 | Actual:", searchInsert([1, 3, 5, 6], 0));

// Test Case 5 - Single element, target exists
console.log("5 | Expected: 0 | Actual:", searchInsert([5], 5));

// Test Case 6 - Single element, target smaller
console.log("6 | Expected: 0 | Actual:", searchInsert([5], 2));

// Test Case 7 - Single element, target greater
console.log("7 | Expected: 1 | Actual:", searchInsert([5], 8));

// Test Case 8 - Two elements, target between them
console.log("8 | Expected: 1 | Actual:", searchInsert([1, 3], 2));

// Test Case 9 - Negative numbers
console.log("9 | Expected: 2 | Actual:", searchInsert([-10, -5, 0, 5], 0));

// Test Case 10 - Negative target
console.log("10 | Expected: 1 | Actual:", searchInsert([-10, -5, 0, 5], -7));

// Test Case 11 - Insert before the first element
console.log("11 | Expected: 0 | Actual:", searchInsert([2, 4, 6, 8], 1));

// Test Case 12 - Insert after the last element
console.log("12 | Expected: 4 | Actual:", searchInsert([2, 4, 6, 8], 10));

// Test Case 13 - Target exists at the first index
console.log("13 | Expected: 0 | Actual:", searchInsert([1, 3, 5, 6], 1));

// Test Case 14 - Target exists at the last index
console.log("14 | Expected: 3 | Actual:", searchInsert([1, 3, 5, 6], 6));
```

---

## Approaches to Solve the Problem

There are three common approaches to solve this problem.

### Approach 1: Brute Force – Linear Search

**Idea:**

1. Traverse the array from the beginning.
2. Compare each element with the target.
3. If an element equals the target, return its index.
4. If an element is greater than the target, return its index because that is the correct insertion position.
5. If no element is greater than or equal to the target, return the array length.

**Complexity:**

- Time Complexity: O(n)
- Space Complexity: O(1)

### Approach 2: Binary Search – Iterative

**Idea:**

Since the array is already sorted, use Binary Search.

1. Initialize `left = 0`.
2. Initialize `right = nums.length - 1`.
3. Calculate the middle index.
4. If `nums[mid] === target`, return `mid`.
5. If `nums[mid] < target`, search the right half.
6. Otherwise, search the left half.
7. When the loop ends, return `left`.

**Complexity:**

- Time Complexity: O(log n)
- Space Complexity: O(1)

### Approach 3: Binary Search – Recursive

**Idea:**

Use recursion to divide the search range into smaller halves.

1. Calculate the middle index.
2. If the middle element equals the target, return its index.
3. If the middle element is smaller, recursively search the right half.
4. Otherwise, recursively search the left half.
5. When the search range becomes empty, return the insertion position.

**Complexity:**

- Time Complexity: O(log n)
- Space Complexity: O(log n) because of the recursion call stack.

---

## Approach Comparison

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Linear Search | O(n) | O(1) |
| Iterative Binary Search | O(log n) | O(1) |
| Recursive Binary Search | O(log n) | O(log n) |

---

## Recommended Learning Order

1. Solve using Linear Search (Brute Force).
2. Understand why sorted arrays allow Binary Search.
3. Implement Iterative Binary Search.
4. Implement Recursive Binary Search.
5. Compare their time and space complexities.

**Important:** The problem explicitly requires O(log n) runtime complexity as a follow-up. Your final accepted solution should use Binary Search.
