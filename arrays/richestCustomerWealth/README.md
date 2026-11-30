# 1672. Richest Customer Wealth

**LeetCode Problem:** [Richest Customer Wealth](https://leetcode.com/problems/richest-customer-wealth/)

**Difficulty:** Easy

**Topic:** Arrays, Matrix, Traversal

---

## Problem Statement

You are given an `m x n` integer grid `accounts` where `accounts[i][j]` represents the amount of money the `i-th` customer has in the `j-th` bank.

Return the **wealth that the richest customer has**.

A customer's wealth is the total amount of money they have across all their bank accounts. The richest customer is the customer who has the maximum wealth.

### Example 1

**Input:**
```javascript
accounts = [[1,2,3],[3,2,1]]
```

**Output:**
```javascript
6
```

**Explanation:**

- Customer 1 wealth = 1 + 2 + 3 = 6
- Customer 2 wealth = 3 + 2 + 1 = 6

Both customers have the same wealth, so return 6.

### Example 2

**Input:**
```javascript
accounts = [[1,5],[7,3],[3,5]]
```

**Output:**
```javascript
10
```

**Explanation:**

- Customer 1 wealth = 1 + 5 = 6
- Customer 2 wealth = 7 + 3 = 10
- Customer 3 wealth = 3 + 5 = 8

The richest customer has wealth 10.

### Example 3

**Input:**
```javascript
accounts = [[2,8,7],[7,1,3],[1,9,5]]
```

**Output:**
```javascript
17
```

**Explanation:**

- Customer 1 wealth = 2 + 8 + 7 = 17
- Customer 2 wealth = 7 + 1 + 3 = 11
- Customer 3 wealth = 1 + 9 + 5 = 15

The richest customer has wealth 17.

---

## Constraints

- `m == accounts.length`
- `n == accounts[i].length`
- `1 <= m, n <= 50`
- `1 <= accounts[i][j] <= 100`

---

## Test Cases

```javascript
// Test Case 1
console.log("1 | Expected: 6 | Actual:", maximumWealth([[1,2,3],[3,2,1]]));

// Test Case 2
console.log("2 | Expected: 10 | Actual:", maximumWealth([[1,5],[7,3],[3,5]]));

// Test Case 3
console.log("3 | Expected: 17 | Actual:", maximumWealth([[2,8,7],[7,1,3],[1,9,5]]));

// Test Case 4 - Single customer
console.log("4 | Expected: 15 | Actual:", maximumWealth([[5,5,5]]));

// Test Case 5 - Single bank
console.log("5 | Expected: 9 | Actual:", maximumWealth([[1],[9],[3]]));

// Test Case 6 - All customers have equal wealth
console.log("6 | Expected: 6 | Actual:", maximumWealth([[2,2,2],[3,1,2]]));

// Test Case 7 - Different number of customers and banks
console.log("7 | Expected: 21 | Actual:", maximumWealth([[4,5],[6,7],[2,3]]));

// Test Case 8 - Maximum values
console.log("8 | Expected: 500 | Actual:", maximumWealth([[100,100,100,100,100]]));
```

---

## Approach

1. Traverse each customer's bank accounts.
2. Calculate the total wealth of each customer.
3. Compare each customer's wealth with the maximum wealth found so far.
4. Return the maximum wealth.

## Expected Time and Space Complexity

- **Time Complexity:** O(m × n)
- **Space Complexity:** O(1)

Where:
- `m` = Number of customers.
- `n` = Number of banks.
