
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {

    let maxPro = -Infinity;

    let retPro = 1;

    for (let i = 0; i < nums.length; i++) {

        for (let j = i + 1; j < nums.length; j++) {
            if (maxPro < nums[i] * nums[j]) {
                maxPro = nums[i] * nums[j];
                retPro = (nums[i] - 1) * (nums[j] - 1);
            }
        }
    }
    return retPro;

};

// Test Case 9 - Decreasing order
console.log("9 | Expected: 56 | Actual:", maxProduct([9, 5, 2, 1]));