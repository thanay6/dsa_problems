

/**
 * @param {number[]} nums
 * @return {number}
 */
var findNumbers = function (nums) {

    let evenCount = 0;

    for (let n of nums) {

        let count = 0;

        while (n > 0) {
            count++;
            n = Math.floor(n / 10);
        }

        if (count % 2 === 0) evenCount++


    }
    return evenCount;

};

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