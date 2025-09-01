// Function 1: Find largest number in array using Math.max
const findMax = (numbers) => {
  // Validate input is an array
  if (!Array.isArray(numbers)) throw new Error("Input must be array Ex: 1,3,4");
  // Check array is not empty
  if (numbers.length === 0) throw new Error("Array cannot be empty");
  // Use spread operator to find .max value new find
  return Math.max(...numbers);
};
/*




*/
// Function 2: Count vowels in string using loop
const countVowels = (text) => {
  // Validate input is a string
  if (typeof text !== "string") throw new Error("Input must be string");
  // Defining vowels
  const vowels = "aeiouAEIOU";
  // counter variable
  let count = 0;
  // Loop through each letter
  for (let char of text) {
    // Check if current character is a vowel
    // count if vowel found
    if (vowels.includes(char)) count++;
  }
  // Return final count
  return count;
};
/*




*/
// Function 3: Capitalize first letter of each word
const capitalizeWords = (sentence) => {
  if (typeof sentence !== "string") throw new Error("Input must be string");

  let result = "";
  let words = sentence.split(" ");

  for (let i = 0; i < words.length; i++) {
    // Capitalize first letter, make rest lowercase
    let word = words[i];
    let capitalizedWord =
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();

    // Add to result before first word
    if (i > 0) result += " ";
    result += capitalizedWord;
  }

  return result;
};
/*






*/
// Function 4: Sum all numbers in array using reduce
const sumOfArray = (numbers) => {
  // Validate input is an array
  if (!Array.isArray(numbers)) throw new Error("Input must be array");
  // Use for sum of all numbers and start from 0
  return numbers.reduce((total, num) => total + num, 0);
};
/*




*/
// Main test runner function
const runAllTests = () => {
  console.log("STARTING ALL TESTS");
  console.log("==================");
  /*




*/
  // Test 1: findMax function tests
  console.log("\nTEST 1: findMax function");
  try {
    // Test normal case with multiple numbers
    console.log(
      "Normal case [1,5,2]:",
      findMax([1, 5, 2]) === 5 ? "PASS" : "FAIL"
    );
    // Test with negative numbers
    console.log(
      "Negative numbers:",
      findMax([-3, -1, -8]) === -1 ? "PASS" : "FAIL"
    );
    // Test with single number
    console.log("Single number:", findMax([7]) === 7 ? "PASS" : "FAIL");
  } catch (e) {
    console.log("Error:", e.message);
  }
  /*




*/
  // Test 2: countVowels function tests
  console.log("\nTEST 2: countVowels function");
  try {
    // Test normal sentence with vowels
    console.log(
      "Normal string:",
      countVowels("hello world") === 3 ? "PASS" : "FAIL"
    );

    // Test string with no vowels
    console.log("No vowels:", countVowels("rhythm") === 0 ? "PASS" : "FAIL");
    // Test string with only vowels
    console.log(
      "All vowels:",
      countVowels("AEIOUaeiou") === 10 ? "PASS" : "FAIL"
    );
  } catch (e) {
    console.log("Error:", e.message);
  }
  /*




*/
  // Test 3: capitalizeWords function tests
  console.log("\nTEST 3: capitalizeWords function");
  try {
    // Test normal sentence
    console.log(
      "Normal sentence:",
      capitalizeWords("hello World") === "Hello World" ? "PASS" : "FAIL"
    );
    // Test single word
    console.log(
      "One word:",
      capitalizeWords("javascript") === "Javascript" ? "PASS" : "FAIL"
    );
    // Test mixed U/L Case input
    console.log(
      "Mixed case:",
      capitalizeWords("hElLo woRlD") === "Hello World" ? "PASS" : "FAIL"
    );
  } catch (e) {
    console.log("Error:", e.message);
  }
  /*




*/
  // Test 4: sumOfArray function tests
  console.log("\nTEST 4: sumOfArray function");
  try {
    // Test normal number array
    console.log(
      "Normal case:",
      sumOfArray([1, 2, 3, 4]) === 10 ? "PASS" : "FAIL"
    );
    // Test empty array
    console.log("Empty array:", sumOfArray([]) === 0 ? "PASS" : "FAIL");
    // Test with negative numbers
    console.log(
      "Negative numbers:",
      sumOfArray([-1, 2, -3]) === -2 ? "PASS" : "FAIL"
    );
  } catch (e) {
    console.log("Error:", e.message);
  }

  console.log("\nALL TESTS COMPLETED");
  console.log("===================");
};

// Execute all tests when script runs
runAllTests();
