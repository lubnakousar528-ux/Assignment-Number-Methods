// Method 1: toString()
// Explanation:
// Converts a number into a string (text).
// Eexample:
// const num = 1243253;
// console.log( typeof num.toString());
// Qestion:
// Mam, I used `toString()` in JavaScript, but in console the output shows only `25` instead of `"25"` with double quotes. Why does this happen if the value is converted into a string?

// Method 2: toFixed()
//  Explanation: 

// Used to control decimal numbers after the point. 
// Example:
// const price = 2.34345;
// console.log(price.toFixed(3));
// Question: 
// Mam, I used `toFixed(1)` in JavaScript and noticed that it rounds the number instead of just removing extra decimal values. Why does `99.4567` become `99.5` instead of `99.4`? 
// Method 3: toPrecision() 
//  Explanation: 
// Controls the total number of digits in a number. 
// Example: 
// const  num = 5.6789;
// console.log(num.toPrecision(3));
// Question: 
// Mam, in `toPrecision(3)`, why does the output become `5.68` instead of `5.67`? How does JavaScript round the number in this method? 
// Method 4: Number() 
//  Explanation:

// Converts a string into a number.
// Example: 
// let price = "100";
// console.log(Number(price));
// output:100 
// Question:
// Mam, when we write `"10" + "5"` in JavaScript, why does the output become `105` instead of `15`? How does JavaScript treat numbers written inside quotes? 
// Method 5 name: parseInt() 
// 🔹Short Explanation:

//  parseInt() converts a string into a whole number (integer) 
// Example:
// let price = "99.75";

// console.log(parseInt(price));
// output:99 
// Question:
// Why does `parseInt()` only show the value before the decimal point? 
// Method 6 name parseFloat()
// 🔹 Short Explanation

// parseFloat() converts a string into a decimal number (floating-point number).
// Example:
// let price = "99.75"; 

// console.log(parseFloat(price)); 
// output:99.75 
// Question:
// Why does `parseFloat()` keep the decimal numbers while `parseInt()` removes them?
// Method 7 name:isNaN() 
// 🔹 Short Explanation

// isNaN() checks if a value is Not a Number.
// Example:
// let value = "hello";

// console.log(isNaN(value));
// output=ture 
// Question:
// Understand:

// "hello" is not a number, so isNaN() returns true.
// valueOf() Method 8:
// short Explanation:
// valueOf() returns a number as a number.
// EXample:
// let num = 100; 
// console.log(num.valueOf()); 
// output:100 
// question:
// What is the purpose of the `valueOf()` method in JavaScript, and why do we need it when JavaScript already uses the actual value automatically? 
// Number.isSafeInteger() Method 9
// 🔹 Short Explanation

// Number.isSafeInteger() checks whether a number is a safe integer within JavaScript’s limit or not.
// Example:
// console.log(Number.isSafeInteger(100));
// output true 
// Easy way to remember:

//  “Is this number safe to use without precision errors?”
// Number.isFinite() Method 10 
// 🔹 Short Explanation
// Number.isFinite() checks whether a value is a finite number (not Infinity, -Infinity, or NaN).
// Example:
// console.log(Number.isFinite(100));
// output true 
quesiton:
// What is the difference between `Number.isFinite()` and the global `isFinite()` method in JavaScript? 
