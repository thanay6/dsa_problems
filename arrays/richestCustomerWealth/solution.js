

var maximumWealth = function(accounts) {

    let maxSum = -Infinity;

    for(let i =0; i< accounts.length; i++){
        let sum = 0;

        for(let j = 0; j< accounts[i].length; j++){
            sum += accounts[i][j];
        }

        if(sum > maxSum) maxSum = sum;
    }

    return maxSum;
    
};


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