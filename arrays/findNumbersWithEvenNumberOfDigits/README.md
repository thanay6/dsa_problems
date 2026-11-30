# 1295. Find Numbers with Even Number of Digits

**LeetCode Problem:** [Find Numbers with Even Number of Digits](https://leetcode.com/problems/find-numbers-with-even-number-of-digits/)

**Difficulty:** Easy

**Topics:** Array, Math

---

## Problem Statement

Given an array `nums` of integers, return how many of them contain an even number of digits.

### Example 1

**Input:**
```javascript
nums = [12,345,2,6,7896]
```

**Output:**
```javascript
2
```

**Explanation:**

- 12 contains 2 digits (Even).
- 345 contains 3 digits (Odd).
- 2 contains 1 digit (Odd).
- 6 contains 1 digit (Odd).
- 7896 contains 4 digits (Even).

Only 12 and 7896 have an even number of digits.

### Example 2

**Input:**
```javascript
nums = [555,901,482,1771]
```

**Output:**
```javascript
1
```

**Explanation:**

- 555 contains 3 digits (Odd).
- 901 contains 3 digits (Odd).
- 482 contains 3 digits (Odd).
- 1771 contains 4 digits (Even).

Only 1771 has an even number of digits.

---

## Constraints

- `1 <= nums.length <= 500`
- `1 <= nums[i] <= 10^5`

---

## Test Cases

```javascript
// Test Case 1 - Basic example
console.log("1 | Expected: 2 | Actual:", findNumbers([12,345,2,6,7896]));

// Test Case 2 - Only one number has even digits
console.log("2 | Expected: 1 | Actual:", findNumbers([555,901,482,1771]));

// Test Case 3 - All numbers have even digits
console.log("3 | Expected: 4 | Actual:", findNumbers([10,1000,10000,100000]));

// Test Case 4 - All numbers have odd digits
console.log("4 | Expected: 0 | Actual:", findNumbers([1,12,123,12345]));

// Test Case 5 - Single element with even digits
console.log("5 | Expected: 1 | Actual:", findNumbers([1234]));

// Test Case 6 - Single element with odd digits
console.log("6 | Expected: 0 | Actual:", findNumbers([123]));

// Test Case 7 - Numbers with different digit lengths
console.log("7 | Expected: 3 | Actual:", findNumbers([1,22,333,4444,55555,666666]));
```

---

## Approach

1. Initialize a counter to store the number of integers with even digits.
2. Traverse through the given array.
3. Count the number of digits in each integer.
4. Check whether the digit count is even using the modulo operator (`% 2`).
5. If it is even, increment the counter.
6. Return the final counter.

## Expected Time and Space Complexity

- **Time Complexity:** O(n × d), where `n` is the number of elements and `d` is the maximum number of digits in an element.
- **Space Complexity:** O(1)

Where:
- `n` = Number of elements in the array.
- `d` = Maximum number of digits in an integer.
