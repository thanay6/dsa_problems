
var searchInsert = function (nums, target) {

    for (let i = 0; i < nums.length; i++) {
        if(nums[i] >= target) return i;
    }
    return nums.length;
};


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