// ==========================================
// 1. STRING MANIPULATION FUNCTIONS
// ==========================================

// Reverse a String
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Count Characters
function countCharacters(str) {
    return str.length;
}

// Capitalize Words (First letter of each word)
function capitalizeWords(sentence) {
    return sentence
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// ==========================================
// 2. ARRAY FUNCTIONS
// ==========================================

// Find Maximum
function findMax(arr) {
    return Math.max(...arr);
}

// Find Minimum
function findMin(arr) {
    return Math.min(...arr);
}

// Sum of Array
function sumArray(arr) {
    return arr.reduce((total, num) => total + num, 0);
}

// Filter Array (Keeps elements that pass a test)
function filterArray(arr, conditionFn) {
    return arr.filter(conditionFn);
}

// ==========================================
// 3. MATHEMATICAL FUNCTIONS
// ==========================================

// Factorial (n!)
function factorial(n) {
    if (n < 0) return "Undefined";
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

// Prime Number Check
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// Fibonacci Sequence
function generateFibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    let sequence = [0, 1];
    while (sequence.length < n) {
        let nextVal = sequence[sequence.length - 1] + sequence[sequence.length - 2];
        sequence.push(nextVal);
    }
    return sequence;
}

// ==========================================
// TESTING AREA (Check your console to see these!)
// ==========================================

console.log("--- String Tests ---");
console.log("Reverse 'JavaScript':", reverseString("JavaScript"));
console.log("Char Count 'Hello':", countCharacters("Hello"));
console.log("Capitalized:", capitalizeWords("hello world this is coding"));

console.log("\n--- Array Tests ---");
const myNumbers = [10, 5, 8, 20, 2];
console.log("Max:", findMax(myNumbers));
console.log("Min:", findMin(myNumbers));
console.log("Sum:", sumArray(myNumbers));
console.log("Filtered (Even numbers only):", filterArray(myNumbers, num => num % 2 === 0));

console.log("\n--- Math Tests ---");
console.log("Factorial of 5:", factorial(5));
console.log("Is 7 Prime?:", isPrime(7));
console.log("Is 10 Prime?:", isPrime(10));
console.log("Fibonacci (8 terms):", generateFibonacci(8));