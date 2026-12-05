// // 1. Personalized Greeting
// var userName = window.prompt("Enter your name:");
// var age = Number(window.prompt("Enter your age:"));
// var birthYear = 2026 - age;
// console.log("Hello " + userName + "! You are " + age + " years old and you were born around " + birthYear);

// // 2. Currency Converter
// var egp = Number(window.prompt("Enter amount in EGP:"));
// var usd = (egp / 47.22).toFixed(2);
// var eur = (egp / 54.35).toFixed(2);
// var gbp = (egp / 61.95).toFixed(2);
// console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");

// // 3. Even or Odd Checker
// var num = Number(window.prompt("Enter a number:"));
// if (num % 2 == 0) {
//     console.log(num + " is an even number");
// } else {
//     console.log(num + " is an odd number");
// }

// // 4. Time of Day Greeting
// var hour = 14;
// if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");
// } else if (hour >= 18 && hour <= 23) {
//     console.log("Good evening!");
// }

// // 5. Average Score Calculator
// var score1 = Number(window.prompt("Enter score 1:"));
// var score2 = Number(window.prompt("Enter score 2:"));
// var score3 = Number(window.prompt("Enter score 3:"));
// var avg = ((score1 + score2 + score3) / 3).toFixed(2);
// if (avg >= 50) {
//     console.log("Average: " + avg + ", Status: Pass");
// } else {
//     console.log("Average: " + avg + ", Status: Fail");
// }

// // 6. Simple Calculator
// var num1 = Number(window.prompt("Enter first number:"));
// var num2 = Number(window.prompt("Enter second number:"));
// var operator = window.prompt("Enter operator (+, -, *, /):");
// var result;

// switch (operator) {
//     case "+":
//         result = num1 + num2;
//         break;
//     case "-":
//         result = num1 - num2;
//         break;
//     case "*":
//         result = num1 * num2;
//         break;
//     case "/":
//         result = num1 / num2;
//         break;
//     default:
//         result = "Invalid operator";
// }
// console.log(num1 + " " + operator + " " + num2 + " = " + result);

// // 7. Multiplication Table
// var tableNum = Number(window.prompt("Enter a number:"));
// for (var i = 1; i <= 10; i++) {
//     console.log(tableNum + " x " + i + " = " + (tableNum * i));
// }

// // 8. Even Numbers Printer
// var evenStr = "";
// for (var i = 2; i <= 10; i += 2) {
//     evenStr += i;
// }
// console.log(evenStr);

// // 9. Factorial Calculator
// var fact = 1;
// for (var i = 5; i >= 1; i--) {
//     fact *= i;
// }
// console.log(fact);

// // 10. Smallest Integer Finder
// var n = 1;
// while (n * n <= 50) {
//     n++;
// }
// console.log(n);

// // 11. Value Swapper (without third variable)
// var a = Number(window.prompt("Enter num1:"));
// var b = Number(window.prompt("Enter num2:"));
// a = a + b;
// b = a - b;
// a = a - b;
// console.log("After Swapping: num1=" + a + ", num2=" + b);

// // 12. Movie Access Checker
// var userAge = Number(window.prompt("Enter age:"));
// var ticketAnswer = window.prompt("Do you have a ticket? (yes/no)");
// var hasTicket = (ticketAnswer == "yes");
// var accessGranted = (userAge >= 18 || hasTicket);
// console.log("Access granted: " + accessGranted);

// // 13. Largest Number Finder (nested if)
// var x = Number(window.prompt("Enter first number:"));
// var y = Number(window.prompt("Enter second number:"));
// var z = Number(window.prompt("Enter third number:"));
// var largest;

// if (x >= y) {
//     if (x >= z) {
//         largest = x;
//     } else {
//         largest = z;
//     }
// } else {
//     if (y >= z) {
//         largest = y;
//     } else {
//         largest = z;
//     }
// }
// console.log("Largest number is: " + largest);

// // 14. Salary Calculator
// var hours = Number(window.prompt("Enter hours worked:"));
// var rate = Number(window.prompt("Enter hourly rate:"));
// var regular = 0;
// var overtime = 0;

// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
// } else {
//     regular = hours * rate;
// }
// var total = regular + overtime;
// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);

// // 15. BMI Calculator
// var weight = Number(window.prompt("Enter weight (kg):"));
// var height = Number(window.prompt("Enter height (m):"));
// var bmi = weight / (height * height);
// var category = "";

// if (bmi < 18.5) {
//     category = "Underweight";
// } else if (bmi <= 24.9) {
//     category = "Normal weight";
// } else if (bmi <= 29.9) {
//     category = "Overweight";
// } else {
//     category = "Obese";
// }
// console.log("BMI: " + bmi.toFixed(2) + " - " + category);

// // 16. Shopping Cart Total
// var subtotal = Number(window.prompt("Enter purchase amount:"));
// var tax = subtotal * 0.1;
// var discount = 0;
// if (subtotal > 100) {
//     discount = subtotal * 0.05;
// }
// var finalPrice = subtotal + tax - discount;
// console.log("Subtotal: $" + subtotal + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);

// // 17. ATM Simulator
// var operation = window.prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):");
// var currentBalance = 500;
// var amount = 0;

// switch (operation) {
//     case "1":
//         console.log("Your balance is: $" + currentBalance);
//         break;
//     case "2":
//         amount = Number(window.prompt("Enter amount to withdraw:"));
//         currentBalance = currentBalance - amount;
//         console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
//         break;
//     case "3":
//         amount = Number(window.prompt("Enter amount to deposit:"));
//         currentBalance = currentBalance + amount;
//         console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
//         break;
//     default:
//         console.log("Invalid operation");
// }

// // 18. FizzBuzz
// for (var i = 1; i <= 100; i++) {
//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log("FizzBuzz");
//     } else if (i % 3 == 0) {
//         console.log("Fizz");
//     } else if (i % 5 == 0) {
//         console.log("Buzz");
//     } else {
//         console.log(i);
//     }
// }

// // 19. Star Pattern Printer
// var rows = Number(window.prompt("Enter number of rows:"));
// for (var i = 1; i <= rows; i++) {
//     var stars = "";
//     for (var j = 1; j <= i; j++) {
//         stars += "*";
//     }
//     console.log(stars);
// }

// // 20. Sum of Digits
// var digits = window.prompt("Enter a number:");
// var sum = 0;
// for (var i = 0; i < digits.length; i++) {
//     sum += Number(digits[i]);
// }
// console.log("Sum of digits: " + sum);