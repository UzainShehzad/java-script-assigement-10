// ASSIGNMENT 10
function power(a, b) {
  let result = 1;
  for (let i = 1; i <= b; i++) {
    result = result * a;
  }
  return result;
}

console.log("\nQ1) Power Function");
let base = +prompt("Q1: Enter base (a):");
let exponent = +prompt("Q1: Enter exponent (b):");
console.log(base + "^" + exponent + " =", power(base, exponent));




function isLeapYear(year) {
  if (year % 400 === 0) return true;
  if (year % 100 === 0) return false;
  if (year % 4 === 0) return true;
  return false;
}

console.log("\nQ2) Leap Year Check");
let year = +prompt("Q2: Enter year:");
console.log(year, isLeapYear(year) ? "is Leap Year ✅" : "is NOT Leap Year ❌");




function semiPerimeter(a, b, c) {
  return (a + b + c) / 2;
}

function triangleArea(a, b, c) {
  let S = semiPerimeter(a, b, c);
  let area = Math.sqrt(S * (S - a) * (S - b) * (S - c));
  return area;
}

console.log("\nQ3) Triangle Area");
let a = +prompt("Q3: Enter side a:");
let b = +prompt("Q3: Enter side b:");
let c = +prompt("Q3: Enter side c:");
console.log("Triangle Area =", triangleArea(a, b, c));




function calculateAverage(m1, m2, m3) {
  return (m1 + m2 + m3) / 3;
}

function calculatePercentage(m1, m2, m3) {
  let total = m1 + m2 + m3;
  return (total / 300) * 100;
}

function mainFunctionMarks() {
  let m1 = +prompt("Q4: Enter marks of Subject 1 (out of 100):");
  let m2 = +prompt("Q4: Enter marks of Subject 2 (out of 100):");
  let m3 = +prompt("Q4: Enter marks of Subject 3 (out of 100):");

  let avg = calculateAverage(m1, m2, m3);
  let percent = calculatePercentage(m1, m2, m3);

  console.log("Q4 Result:");
  console.log("Average =", avg);
  console.log("Percentage =", percent.toFixed(2) + "%");
}


console.log("\nQ4) Marks Average & Percentage");
mainFunctionMarks();




function myIndexOf(str, char) {
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) {
      return i;
    }
  }
  return -1;
}

console.log("\nQ5) Custom indexOf");
let str = prompt("Q5: Enter a string:");
let char = prompt("Q5: Enter single character to find:");
console.log("Index =", myIndexOf(str, char));




function removeVowels(sentence) {
  let result = "";

  for (let i = 0; i < sentence.length; i++) {
    let ch = sentence[i].toLowerCase();

    if (ch !== "a" && ch !== "e" && ch !== "i" && ch !== "o" && ch !== "u") {
      result += sentence[i];
    }
  }

  return result;
}

console.log("\nQ6) Remove Vowels");
let sentence = prompt("Q6: Enter a sentence (max 25 chars):");
console.log("Without vowels =", removeVowels(sentence));




function isVowel(ch) {
  switch (ch) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
      return true;
    default:
      return false;
  }
}

function countTwoVowelsInRow(text) {
  let count = 0;

  for (let i = 0; i < text.length - 1; i++) {
    let first = text[i].toLowerCase();
    let second = text[i + 1].toLowerCase();

    if (isVowel(first) && isVowel(second)) {
      count++;
    }
  }

  return count;

  console.log("\nQ7) Two Vowels in Succession Count");
let line = prompt("Q7: Enter a line:");
console.log("Count =", countTwoVowelsInRow(line));


}




function toMeters(km) {
  return km * 1000;
}

function toFeet(km) {
  return km * 3280.84;
}

function toInches(km) {
  return km * 39370.1;
}

function toCentimeters(km) {
  return km * 100000;
}

console.log("\nQ8) Distance Converter");
let km = +prompt("Q8: Enter distance in KM:");
console.log("Meters =", toMeters(km));
console.log("Feet =", toFeet(km).toFixed(2));
console.log("Inches =", toInches(km).toFixed(2));
console.log("Centimeters =", toCentimeters(km));




function overtimePay(hoursWorked) {
  if (hoursWorked > 40) {
    let overtimeHours = hoursWorked - 40;
    return overtimeHours * 12;
  }
  return 0;
}

console.log("\nQ9) Overtime Pay");
let hours = +prompt("Q9: Enter total hours worked:");
console.log("Overtime Pay = Rs.", overtimePay(hours));




function cashierNotes(amount) {
  let hundred = Math.floor(amount / 100);
  amount = amount % 100;

  let fifty = Math.floor(amount / 50);
  amount = amount % 50;

  let ten = Math.floor(amount / 10);
  amount = amount % 10;

  console.log("100 Notes =", hundred);
  console.log("50 Notes  =", fifty);
  console.log("10 Notes  =", ten);

  if (amount !== 0) {
    console.log("Remaining (cannot be given in 10/50/100) =", amount);
  }
}

console.log("\nQ10) Cashier Notes");
let withdraw = +prompt("Q10: Enter amount to withdraw (in hundreds):");
cashierNotes(withdraw);