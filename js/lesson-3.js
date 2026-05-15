// Завдання 1:

// Дано масив чисел [1, 2, 3, 4, 5]. Створіть новий масив, що містить
// квадрати кожного елементу вхідного масиву.
// Очікуваний результат: [1, 4, 9, 16, 25].

// const numbers = [1, 2, 3, 4, 5]

// const sqrNumbers = numbers.map(numb => numb ** 2)
// console.log(sqrNumbers)


// Завдання 2:

// Дано масив об'єктів. Створіть новий масив, що містить всі значення
// з масивів values кожного об'єкту, збережених в одному масиві.
// Очікуваний результат: [1, 2, 3, 4, 5, 6, 7, 8, 9].

// const data = [
//  { id: 1, values: [1, 2, 3] },
//  { id: 2, values: [4, 5, 6] },
//  { id: 3, values: [7, 8, 9] },
// ];

// const newArr = data.flatMap(value => value.values);

// console.log(newArr)


// Завдання 3:

// Дано масив об'єктів.
// Перевірте, чи є хоча б один об'єкт з віком менше 20 років.
// Очікуваний результат: true.

// const people = [
//  { name: 'John', age: 27 },
//  { name: 'Jane', age: 31 },
//  { name: 'Bob', age: 19 },
// ];

// const isYoung = people.some(person => person.age < 20)
// console.log(isYoung);

// Завдання 4:

// Дано масив чисел [2, 4, 6, 8, 10].
// Перевірте, чи є кожен елемент масиву парним. Очікуваний результат: true.

// const numbers = [2, 4, 6, 8, 10];

// const allEven = numbers.every(num => num % 2 === 0);
// console.log(allEven);

// Завдання 5:

// Знайдіть перше непарне число

// const numbers = [2, 1, 6, 8, 9, 10, 12];

// const allFind = numbers.find(num => num % 2 !== 0);
// console.log(allFind)




// const users = [
//  { name: 'Asha', age: 25 },
//  { name: 'Aleg', age: 18 },
//  { name: 'Arta', age: 30 }
// ];

// const sortedUsers = users.toSorted((a, b) => a.name.localeCompare(b.name))

// console.log(sortedUsers);




// Розроби клас Calculator, який дозволяє виконувати арифметичні 
 //  операції над числом за допомогою методів класу, підтримуючи  
 // ланцюжковий виклик (method chaining).
 //
 // Вимоги до класу Calculator
 // - Метод number(value)
 // Встановлює початкове значення для наступних обчислень.
 // Повертає сам об'єкт (this) для підтримки ланцюжкових викликів.
 
 // - метод getResult, Повертає поточний результат усіх операцій.
 // Не змінює значення, просто повертає його.
 
 // - метод add - Додає value до поточного значення.
 // Повертає сам об'єкт (this) для підтримки ланцюжкових викликів.
 
 // - метод subtract - Віднімає value від поточного значення. Повертає this.
 
// - метод divide - Ділить поточне значення на value, якщо value не дорівнює 0.
// Якщо value === 0, викидає помилку з повідомленням про неможливість ділення.
// Повертає сам об'єкт (this) для підтримки ланцюжкових викликів.
 
 // - метод multiply -Множить поточне значення на value. Повертає this.
 
 // Об'єкт класу може проводити послідовні операції у вигляді ланцюжка
 
 // Приклад використання:
 
class Calculator {
    
     constructor(params) {
    this.currentValue = params;
    }
    
    number(value) {
        this.currentValue = value;
        return this;
    }

    add(value) {
        this.currentValue += value;
        return this;
    }

    subtract(value) {
        this.currentValue -= value;
        return this;
    }
    
    divide (value) {
        if (value !== 0) {
            this.currentValue /= value;
            return this;
        } else {
            return alert('Не можна ділити на 0');
        }
    }

        multiply (value) {
            this.currentValue *= value;
            return this;
        }

    getResult() {
        return this.currentValue;
    }
 }
 
 const calc = new Calculator();


const result = calc
  .number(10)   // Встановлюємо початкове значення 10
  .add(5)       // Додаємо 5 (10 + 5 = 15)
  .subtract(3)  // Віднімаємо 3 (15 - 3 = 12)
  .multiply(4)  // Множимо на 4 (12 * 4 = 48)
  .divide(2)    // Ділимо на 2 (48 / 2 = 24)
  .getResult(); // Отримуємо результат: 24


  console.log(result); // 24
