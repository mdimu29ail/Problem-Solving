// Problem 1: Reverse a String

function reverseString(str) {
  let reversed = '';
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}
console.log(reverseString('hello')); //Output: 'olleh';

// Problem 2: Count Vowels in a String
function countVowels1(str) {
  let count = 0;
  let vowels = 'aeiouAEIOU';
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
  }
  return count;
}

console.log(countVowels1('programming')); // Output: 3

// Problem 3: Check for Palindrome

function Palindrome(str) {
  let reversed = str.split('').reverse().join('');

  if (str === reversed) {
    return true;
  } else {
    return false;
  }
}

console.log(Palindrome('madam')); // true
console.log(Palindrome('hello')); // false

// Problem 4: Find the Maximum Number
function findMax(numbers) {
  return Math.max(...numbers);
}

let numbers = [5, 1, 9, 3];
console.log(findMax(numbers));

// Problem 5: Remove Duplicates from an Array
function removeDuplicates4(arr) {
  let unique = [];
  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) unique.push(arr[i]);
  }
  return unique;
}

console.log(removeDuplicates4([1, 2, 2, 3, 4, 4])); // [1, 2, 3, 4]

// Problem 6: Sum of All Numbers in an Array

function sumArray(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}

console.log(sumArray([1, 2, 3, 4])); // 10

// Problem 7: Find Even Numbers in an Array
function findEvenNumbers(arr) {
  let evenNumbers = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evenNumbers.push(arr[i]);
    }
  }
  return evenNumbers;
}

console.log(findEvenNumbers([1, 2, 3, 4, 5, 6])); // [2, 4, 6]

// Problem 8: Capitalize First Letter of Each Word

function capitalizeWords(str) {
  let words = str.split(' ');
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }
  return words.join(' ');
}

console.log(capitalizeWords('hello world')); // "Hello World"
console.log(capitalizeWords('javascript is fun')); // "Javascript Is Fun"

// Problem 9: Find the Factorial of a Number

function factorialWhile(n) {
  let result = 1;
  let i = 1;
  while (i <= n) {
    result *= i;
    i++;
  }
  return result;
}

console.log(factorialWhile(5)); // 120

// Problem 10: PingPong Challenge
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log('PingPong');
    } else if (i % 3 === 0) {
      console.log('Ping');
    } else if (i % 5 === 0) {
      console.log('Pong');
    } else {
      console.log(i);
    }
  }
}

pingPong();
