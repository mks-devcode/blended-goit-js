// Завдання 1:

// Запропонуйте користувачу ввести число за допомогою prompt().
// Збережіть введене значення у змінну number.
// Перевірте, чи дорівнює змінна number числу 10:
//    Якщо так – виведіть повідомлення 'Вірно' у alert().
//    Якщо ні – виведіть 'Невірно'.

// Підказка: prompt завжди повертає рядок (String), тому перед перевіркою
// перетворіть значення на число за допомогою Number().


// const number = Number(prompt("Введіть число:"));
// // const number = +1prompt("Введіть число:");

// if (number === 10) {
//   alert("Вірно");
// } else {
//   alert("Невірно");
// }

// number === 10 ? alert("Вірно") : alert("Невірно");
// // alert(number === 10 ? "Вірно" : "Невірно");


// Завдання 2:

// У змінній min лежить випадкове число від 0 до 59.
// Визначте, в яку чверть години потрапляє
// це число (у першу, другу, третю чи четверту).
// Виведіть в alert відповідне повідомлення, наприклад:
// "10 входить в першу чверть"


// const min = Math.floor(Math.random() * 60);

// if (min <= 15) {
//     alert (`${min} входить в першу чверть`);
// } else if (min > 15 && min <= 30) {
//     alert (`${min} входить в другу чверть`);
// } else if (min > 30 && min <= 45) {
//     alert (`${min} входить в третю чверть`);
// } else  {
//     alert (`${min} входить в четверту чверть`);
// }


// Завдання 3:

// Змінна num може набувати 4 значення: '1', '2', '3' або '4'
// (запитуй це значення у користувача через prompt).
// Якщо вона має значення '1', то у змінну result запишіть 'зима',
// якщо має значення '2' - 'весна' і так далі.
// Розв'яжіть завдання через switch-case.
// Не забудьте про дефолтне значення, на випадок, якщо користувач
// введе в prompt щось інше. В такому випадку result має набувати значення:
// "Вибачте, але ви маєте ввести значення від 1 до 4 включно".
// Значення змінної result виведіть в консоль.


// const num = Number(prompt("Введіть число:"));
// let result = '';
// switch (num) {
//     case 1:
//         result = 'зима';
//         break;
//     case 2:
//         result = 'весна';
//         break;
//     case 3:
//         result = 'літо';
//         break;
//     case 4:
//         result = 'осінь';
//         break;
//     default: result = 'Вибачте, але ви маєте ввести значення від 1 до 4 включно';
// }
// alert(result)


// Завдання 7:

// Напишіть функцію getNumbers(min, max), що приймає 2 параметри -
// мінімальне і максимальне число відповідно.
// Напишіть цикл всередині функції, який виводить у консоль
// всі числа від max до min за спаданням.
// Окрім цього, підрахуйте суму всіх парних чисел в цьому циклі
// і поверніть її з функції.

// function getNumbers(min, max) {
// //   перевірка, що параметри - це числа
//   if (typeof min !== "number" || typeof max !== "number") {
//     return "Not a number";
//   }
  
//   let sum = 0;

//   for (let i = max; i >= min; i--) {
//     console.log(i);
//     if (i % 2 === 0) {
//       sum += i; // sum = sum + i;
//     }
//   }
//   return sum;
// }

// console.log(getNumbers(1, 10));
// console.log(getNumbers(5, 50));
// console.log(getNumbers("123", 1));


// Завдання 8:

// Напишіть функцію min(a, b), яка приймає 2 числа і повертає меньше з них.
// Потрібно додати перевірку, що функція отримує саме числа, в іншому випадку
// повертати з функції рядок - 'Not a number!'.

// function min(a, b) {
//     if (typeof a !== 'number' || typeof b !== 'number') {
//         return 'Not a number';
//     }
//     // if (a < b) {
//     //     return a;
//     // } else {
//     //     return b;
//     // }
//     return Math.min(a, b);
// }

// console.log(min(15, 10));
// console.log(min(5, 10));
// console.log(min(55, 100));
// console.log(min(2, 190));


// Завдання 9:

// Напишіть функцію isAdult(age), яка  приймає число - вік користувача і повертає true,
// якщо параметр age більше чи дорівнює 18.
// В іншому випадку вона запитує підтвердження через confirm
// і повертає його результат (true/false).

// function isAdult(age) {

//     // if (age >= 18) {
//     //     return true;
//     // } else {
//     //     return confirm('Вам виповнилось 18 років?');
//     // };

//    return age >= 18 ? true : confirm('Вам виповнилось 18 років?');
// }

// console.log(isAdult(25));
// console.log(isAdult());




// Завдання 10:

// Напишіть функцію fizzBuzz(num), яка приймає число і перевіряє кожне число від 1 до num:
// Якщо число ділитися  без остачі на 3 - виводить в консоль 'fizz',
// якщо ділиться  без остачі на 5 - виводить в консоль 'buzz',
// якщо ділиться  без остачі і на 3, і на 5 - виводить в консоль 'fizzbuzz'.

// function fizzBuzz(num) {
//     for (let i = 1; i <= num; i++) {
//         if (i % 3 === 0 && i % 5 === 0) {
//             console.log('fizzbuzz');
//         } else if (i % 3 === 0) {
//             console.log('buzz');
//         } else if (i % 5 === 0) {
//             console.log('buzz');
//         };
//     };
// };

// // function fizzBuzz(num) {
// //     for (let i = 1; i <= num; i++) {
// //         const res = ((i % 3 === 0) && (i % 5 === 0)) ? 'fizzbuzz' : (i % 3 === 0) ? 'fizz' : (i % 5 === 0) ? 'buzz' : i;
// //         console.log(res);
// //     };
// // } 

// fizzBuzz(3);
// fizzBuzz(10);
// fizzBuzz(66);




// Задача-17
// Напишіть функцію, яка приймає один параметр number. Якщо число парне, поверніть "Парне", якщо непарне, поверніть "Непарне".

// function getNumber(number) {
//     return number % 2 === 0 ? 'Парне' : 'Непарне';
// }

// console.log(getNumber(133));

// Задача-43
// Напишіть функцію, яка приймає один параметр grade.Використовуючи switch,
// поверніть "Відмінно", "Добре", "Задовільно", "Незадовільно" в залежності від оцінки: "A" - "Відмінно", "B" - "Добре", "C" - "Задовільно", "D" або "F" - "Незадовільно".

// function foo(grade) {
//     let result = '';
//     switch (grade) {
//         case 'A':
//             result = 'Відмінно';
//             break;
//         case 'B':
//             result = 'Добре';
//             break;
//         case 'C':
//             result = 'Задовільно';
//             break;
//         case 'D':
//         case 'F':
//             result = 'Незадовільно';
//             break;
//     }
//     return result;
// }

// console.log(foo('A'));



// function getOrderQuantity(order) {
//   return order.length;
// }

// console.log(getOrderQuantity(["apple", "peach", "pear", "banana"]));
// console.log(getOrderQuantity(["apple", "banana"]));
// console.log(getOrderQuantity(["apple", "banana", "pear"]));
// console.log(getOrderQuantity([]));


// function getLastElementMeta(array) {
//     const lastIndex = array.length - 1;
//     const lastValue = array[lastIndex];
//     return [lastIndex, lastValue];
// }

// console.log(getLastElementMeta(["apple", "peach", "pear", "banana"]));
// console.log(getLastElementMeta(["apple", "peach", "pear"]));
// console.log(getLastElementMeta(["apple", "peach"]));
// console.log(getLastElementMeta(["apple"]));


// function getExtremeElements(array) {
//   return [array[0], array[array.length - 1]];
// }

// console.log(getExtremeElements([1, 2, 3, 4, 5]));
// console.log(getExtremeElements(["Earth", "Mars", "Venus"]));
// console.log(getExtremeElements(["apple", "peach", "pear", "banana"]));


// const prices = [100, 250, 50, 150];

// function calculateTotal(prices) {
//     let total = 0;
//     for (const price of prices) {
//         total += price;
//     }
//     return total;
// }

// console.log(calculateTotal(prices));


// function getLength(array) {
//     return array.join('').length;
// }

// console.log(getLength(["Mango", "hurries", "to", "the", "train"]));
// console.log(getLength(["M", "a", "n", "g", "o"]));
// console.log(getLength(["top", "picks", "for", "you"]));


// function calculateEngravingPrice(message, pricePerWord) {
//   const total = message.split(' ').length * pricePerWord;
//   return total;
// }

// console.log(calculateEngravingPrice("JavaScript is in my blood", 10));
// console.log(calculateEngravingPrice("JavaScript is in my blood", 20));
// console.log(calculateEngravingPrice("Web-development is creative work", 40));
// console.log(calculateEngravingPrice("Web-development is creative work", 20));


// function calculateEngravingPrice(message, pricePerWord) {
//   const total = message.split(' ').length * pricePerWord;
//   return total;
// }

// console.log(calculateEngravingPrice("JavaScript is in my blood", 10));
// console.log(calculateEngravingPrice("JavaScript is in my blood", 20));
// console.log(calculateEngravingPrice("Web-development is creative work", 40));
// console.log(calculateEngravingPrice("Web-development is creative work", 20));


// const fruits = ['apple', 'plum', 'pear', 'orange', 'banana'];

// const firstTwoEls = fruits.slice(0, 2)
// const nonExtremeEls = fruits.slice(1, -1)
// const lastThreeEls = fruits.slice(-3)
// console.log(firstTwoEls);
// console.log(nonExtremeEls);
// console.log(lastThreeEls);


// function getSlice(array, value) {
//     const index = array.indexOf(value);
//   if (index === -1) {
//     return [];
//   } else {
//     return array.slice(0, index + 1);
//   }
// }

// console.log(getSlice(["Mango", "Poly", "Ajax"], "Poly"));
// console.log(getSlice(["Mango", "Poly", "Ajax"], "Ajax"));
// console.log(getSlice(["Mango", "Poly", "Ajax"], "Mango"));
// console.log(getSlice(["Mango", "Poly", "Ajax"], "Jacob"));
// console.log(getSlice(["Mango", "Poly", "Ajax"], "Casey"));


// function createArrayOfNumbers(min, max) {
//   const result = [];
//   for (let i = min; i <= max; i++) {
//     result.push(i);
//   }
//   return result
// }

// console.log(createArrayOfNumbers(1, 3));
// console.log(createArrayOfNumbers(14, 17));
// console.log(createArrayOfNumbers(29, 34));
// console.log(createArrayOfNumbers(Math.floor(Math.random() * 11), Math.floor(Math.random() * 21)));

//!==============================

// function calculateTotalPrice(order) {
//   let totalPrice = 0;
//   for (let i = 0; i < order.length; i +=1 ) {
//     totalPrice += order[i];
//   }
//   return totalPrice;
// }

// function calculateTotalPrice(order) {
//   let totalPrice = 0;
//   for (const price of order ) {
//     totalPrice += price;
//   }
//   return totalPrice;
// }

// console.log(calculateTotalPrice([12, 85, 37, 4]));
// console.log(calculateTotalPrice([164, 48, 291]));
// console.log(calculateTotalPrice([412, 371, 94, 63, 176]));


// function getEvenNumbers(start, end) {
//   let correctNumber = [];
//   for (let i = start; i <= end; i++) {
//     if (i % 2 === 0) {
//       correctNumber.push(i);
//     }
//   }
//   return correctNumber;
// }


// console.log (getEvenNumbers(2, 5));
// console.log (getEvenNumbers(3, 11));
// console.log (getEvenNumbers(6, 12));
// console.log (getEvenNumbers(8, 8));
// console.log (getEvenNumbers(7, 7));


// function checkStorage(storage, item) {
//   if (storage.includes(item.toLowerCase())) {
//     return `${item.toLowerCase()} is available to order!`;
//   } else {
//     return 'Sorry! We are out of stock!';
//   }
// }

// console.log(checkStorage(["apple", "plum", "pear"], "plum"));
// console.log(checkStorage(["apple", "plum", "pear"], "pLuM"));
// console.log(checkStorage(["apple", "plum", "pear"], "pear"));
// console.log(checkStorage(["apple", "plum", "pear"], "pEAr"));
// console.log(checkStorage(["apple", "plum", "pear"], "orange"));
// console.log(checkStorage(["apple", "plum", "pear"], "carrot"));


// function checkStorage(storage, item) {
//   const normalizedItem = item.toLowerCase();
//   for (const product of storage) {
//     if (product.includes(normalizedItem)) {
//     return `${item.toLowerCase()} is available to order!`;
//   }
//   }
//   return 'Sorry! We are out of stock!';
// }

// console.log(checkStorage(["apple", "plum", "pear"], "plum"));
// console.log(checkStorage(["apple", "plum", "pear"], "pLuM"));
// console.log(checkStorage(["apple", "plum", "pear"], "pear"));
// console.log(checkStorage(["apple", "plum", "pear"], "pEAr"));
// console.log(checkStorage(["apple", "plum", "pear"], "orange"));
// console.log(checkStorage(["apple", "plum", "pear"], "carrot"));


// function getCommonElements(array1, array2) {
//   const similarArray = [];
//   for (const item of array1) {
//     if (array2.includes(item)) {
//       similarArray.push(item);
//     }
//   }
//   return similarArray;
// }

// console.log(getCommonElements([1, 2, 3], [2, 4]));
// console.log(getCommonElements([1, 2, 3], [2, 1, 17, 19]));
// console.log(getCommonElements([24, 12, 27, 3], [12, 8, 3, 36, 27]));
// console.log(getCommonElements([10, 20, 30, 40], [4, 30, 17, 10, 40]));
// console.log(getCommonElements([1, 2, 3], [10, 20, 30]));


// function calculateTotalPrice(order) {
//   let totalPrice = 0;
//   for (const price of order) {
//     totalPrice += price;
//   }
//   return totalPrice;
// }

// console.log(calculateTotalPrice([12, 85, 37, 4]));
// console.log(calculateTotalPrice([164, 48, 291]));
// console.log(calculateTotalPrice([412, 371, 94, 63, 176]));
// console.log(calculateTotalPrice([]));


// function createReversedArray() {
//   let reversedArray = [];
//   for (const arg of arguments) {
//     reversedArray.push(arg)
//   }
//   return reversedArray.toReversed();
// }

// console.log(createReversedArray(12, 85, 37, 4));
// console.log(createReversedArray(164, 48, 291));
// console.log(createReversedArray(412, 371, 94, 63, 176));

