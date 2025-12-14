// String Manipulation Functions:
// Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}
console.log(reverseString("hello")); // Example

// Count Characters
function countCharacters(str) {
    return str.length;
}
console.log(countCharacters("hello"));

// Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(" ");
}
console.log(capitalizeWords("hello world"));




// Array Functions:
// Find Maximum in an Array
function findMax(arr) {
    return Math.max(...arr);
}
console.log(findMax([1, 5, 3, 9, 2]));

//Find Minimum in an Array 
function findMin(arr) {
    return Math.min(...arr);
}
console.log(findMin([1, 5, 3, 9, 2]));

// Sum of Array
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}
console.log(sumArray([1, 2, 3, 4]));

// Filter Array 
function filterArray(arr, condition) {
    return arr.filter(condition);
}
console.log(filterArray([1, 2, 3, 4, 5], num => num % 2 === 0));



// Mathematical Functions:
// Factorial
function factorial(n) {
    if (n < 0) {
        throw new Error("Factorial is not defined for negative numbers");
    }
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log(factorial(5));

// Prime Number Check
function isPrime(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;

    // Only check divisors up to sqrt(n), skip even numbers
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) {
            return false;
        }
    }
    return true;
}
console.log(isPrime(11));

// Fibonacci Sequence
function fibonacci(n) {
    if (n <= 0) {
        return [];
    } else if (n === 1) {
        return [0];
    }

    const seq = [0, 1];
    while (seq.length < n) {
        const len = seq.length;
        seq.push(seq[len - 1] + seq[len - 2]);
    }
    return seq;
}
console.log(fibonacci(7));
