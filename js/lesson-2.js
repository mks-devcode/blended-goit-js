// Завдання 1:

// Створіть масив styles з елементами 'jazz' і 'blues'
// Додайте до кінця масиву елемент 'rock-n-roll' за допомогою відповідного методу масивів
// Знайдіть елемент 'blues' у масиві та замініть його на 'classic', використовуючи JavaScript-код

// Напишіть функцію logItems(array), яка приймає масив як аргумент
// і виводить у консоль кожен його елемент у форматі:
// "<номер елемента> - <значення елемента>".
// Використайте цикл for для перебору елементів масиву.
// Нумерація елементів повинна починатися з 1 (а не з 0).

// const styles = ['jazz', 'blues'];
// styles.push('rock-n-roll');

// const index = styles.indexOf('blues');
// // console.log(index);

// if (index !== -1) {
//     styles[index] = 'classic';
// }

// const logItems = array => {
//     for (let i = 0; i < array.length; i++) {
//         console.log(`${i + 1} - ${array[i]}`);
//     }
// }

// logItems(styles);


// Завдання 2:

// Напишіть функцію checkLogin(array), яка:
// Приймає масив логінів як аргумент.
// Запитує ім'я користувача через prompt.
// Перевіряє, чи є введене ім'я у переданому масиві.
// Якщо ім'я є в масиві – виводить повідомлення через alert: "Welcome, <name>!"
// Якщо ім'я відсутнє – виводить повідомлення: "User not found".


// function checkLogin(array) {
//     const userName = prompt(`Введіть ім'я`);
//     if (array.includes(userName)) {
//         return alert (`Welcome, ${userName}!`)
//     }
//     return alert(`User not found`);
// }

// console.log(checkLogin(["Peter", "John", "Igor", "Sasha"]));
 


// Напишіть функцію caclculateAverage(),
// яка приймає довільну кількість
// аргументів і повертає їхнє середнє значення.
// Додайте перевірку, що аргументи - це числа.


// function calculateAverage() {
//   let sum = 0;
//   let counter = 0;
//   for (const arg of arguments) {
//     if (typeof arg === "number") {
//       sum += arg;
//       counter++;
//     }
//   }
//   return sum / counter;
// }

// const calculateAverage = (...args) => {
//     const numbers = args.filter(a => typeof a === 'number');
//     if (numbers.length === 0) return 0;
//     const total = numbers.reduce((acc, arg) => acc + arg, 0);
//     return total / numbers.length
// }

// function calculateAverage(...args) {
//   let sum = 0;
//   let counter = 0;
//   for (const arg of args) {
//     if (typeof arg === "number") {
//       sum += arg;
//       counter++;
//     }
//   }
//   return sum / counter;
// }

// console.log(calculateAverage(1, 2, 3, 4, 5));
// console.log(calculateAverage(1, 2, 3, 4, 5, "qwe"));
// console.log(calculateAverage());




// Є об'єкт, в якому зберігаються зарплати команди
// Напишіть код для додавання усіх зарплат та
// збережіть його результат в змінній sum.
// Якщо об'єкт salaries пустий, то результат має бути 0

// const salaries = {
//     Mango: 100,
//     Poly: 160,
//     Ajax: 1470,
// };
  
// let sumSalaries = 0;
// const userKeys = Object.values(salaries);
// for (const key of userKeys) {
//     sumSalaries +=key;
// }

// console.log(sumSalaries);



// Завдання 4:

// Напишіть функцію, яка сумуватиме сусідні числа
// і пушитиме їх в новий масив.

// const someArr = [22, 11, 34, 5, 12, 13, 14, 15];

// уточнення: складати необхідно перше число з другим, потім друге - з третім,
// третє - з четвертим і так до кінця.
// В результаті функція має повертати масив [33, 45, 39, 17, 25, 27, 29].

// const someArr = [22, 11, 34, 5, 12, 13, 14, 15];

// const sumArr = someArr => {
//     const newArr = [];
//     for (let i = 0; i < someArr.length - 1; i++) {
//         newArr.push(someArr[i] + someArr[i + 1])
//     }
//     return console.log(newArr)
// }

// sumArr(someArr)


// Завдання 9:
// Створіть об'єкт calculator з наступними методами:
// read(a, b) - приймає два аргумента і зберігає їх як властивості об'єкта,
// sum() - повертає сумму збереженних значень (з перевіркою на наявність властивостей в об'єкті),
// mult() - перемножає збереженні значення і повертає результат (з перевіркою на наявність властивостей в об'єкті),
// винесіть перевірку на наявність властивостей в об'єкті в окремий метод exist().

// Якщо вказані властивості в обʼєкті відсутні (тобто метод exist повертає false),
// методи sum і mult мають повертати рядок 'No such propeties'

// const calculator = {
//   read(a, b) {
//     this.a = a;
//     this.b = b;
//   },
//   sum() {
//     if (this.exist()) {
//       return this.a + this.b;
//     } else {
//       return 'No such propeties';
//     }
//   },
//   mult() {
//     if (this.exist()) {
//       return this.a * this.b;
//     } else {
//       return 'No such propeties';
//     }
//   },
//   exist() {
//     return this.a !== undefined && this.b !== undefined;
//   },
// };
// calculator.read(1, 3);
// console.log(calculator.sum());
// console.log(calculator.mult());



// class User {
//   // 1. ПРИВАТНІ ВЛАСТИВОСТІ (тільки для внутрішнього користування)
//   #password;

//   // 2. СТАТИЧНІ ВЛАСТИВОСТІ (належать самому Класу, а не об'єктам)
//   static count = 0;

//   // 3. КОНСТРУКТОР (створює ВЛАСНІ властивості кожного об'єкта)
//   constructor(name, email, password) {
//     this.name = name;      // власна властивість
//     this.email = email;    // власна властивість
//     this.#password = password;
//     User.count += 1;       // звертаємось до статичної властивості
//   }

//   // 4. МЕТОДИ (автоматично потрапляють у PROTOTYPE)
//   // Вони спільні для всіх екземплярів
//   sayHello() {
//     console.log(`Привіт, я ${this.name}!`);
//   }

//   // 5. ГЕТТЕРИ ТА СЕТТЕРИ (контроль доступу)
//   get email() {
//     return this._email;
//   }

//   set email(newEmail) {
//     if (newEmail.includes("@")) {
//       this._email = newEmail;
//     }
//   }
// }

// // СТВОРЕННЯ ОБ'ЄКТА (Екземпляра)
// const mango = new User("Mango", "mango@mail.com", "12345");

// console.dir(mango)

Car.#maxPrice < this.price ? 'Error! Price exceeds the maximum' : 'Success! Price is within acceptable limits'
  