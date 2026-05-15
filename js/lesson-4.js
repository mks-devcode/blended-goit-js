// 1
// const doubleNumbers = numbers.map((number) => {
//   return number ** 2;
// });
// const doubleNumbers = numbers.map((number) => number ** 2);
// console.log(doubleNumbers);

// 2
// const getDoubleNumbers = (array) => {
//   return array.map((element) => {
//     return element ** 2;
//   });
// };
// const getDoubleNumbers = (array) => array.map((element) => element ** 2);
// console.log(getDoubleNumbers(numbers));



// Завдання 2:

// Дано масив об'єктів. Створіть новий масив, що містить всі значення
// з масивів values кожного об'єкту, збережених в одному масиві.
// Очікуваний результат: [1, 2, 3, 4, 5, 6, 7, 8, 9].

// const data = [
//  { id: 1, values: [1, 2, 3] },
//  { id: 2, values: [4, 5, 6] },
//  { id: 3, values: [7, 8, 9] },
// ];

// const arrValues = Object.values(data);
// const sumArr = arrValues((value) => arrValues.concat(value));
// console.log(sumArr);



// Завдання 11:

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
 // const calc = new Calculator();


// const result = calc
//   .number(10)   // Встановлюємо початкове значення 10
//   .add(5)       // Додаємо 5 (10 + 5 = 15)
//   .subtract(3)  // Віднімаємо 3 (15 - 3 = 12)
//   .multiply(4)  // Множимо на 4 (12 * 4 = 48)
//   .divide(2)    // Ділимо на 2 (48 / 2 = 24)
//   .getResult(); // Отримуємо результат: 24


//   console.log(result); // 24

// class Calculator {
//   constructor() {
//     this.value = 0;
//   }
//   number(value) {
//     this.value = value;
//     return this;
//   }
//   getResult() {
//     return this.value;
//   }
//   add(value) {
//     this.value += value;
//     return this;
//   }
//   subtract(value) {
//     this.value -= value;
//     return this;
//   }
//   divide(value) {
//     if (value === 0) {
//       console.error(`Помилка, на 0 ділити не можна!`);
//     } else {
//       this.value /= value;
//     }
//     return this;
//   }
//   multiply(value) {
//     this.value *= value;
//     return this;
//   }
// }

//  const calc = new Calculator();


// const result = calc
//   .number(10)   // Встановлюємо початкове значення 10
//   .add(5)       // Додаємо 5 (10 + 5 = 15)
//   .subtract(3)  // Віднімаємо 3 (15 - 3 = 12)
//   .multiply(4)  // Множимо на 4 (12 * 4 = 48)
//   .divide(2)    // Ділимо на 2 (48 / 2 = 24)
//   .getResult(); // Отримуємо результат: 24


//   console.log(result); // 24




// Завдання 1:

// 1 - отримай body елемент і виведи його в консоль;
// const bodyEl = document.querySelector('body');
// // console.log(bodyEl)


// // 2 - отримай елемент id="title" і виведи його в консоль;
// const titleElement = document.getElementById("title")
// // const titleElement = document.querySelector("#title")

// // console.log(titleElement)

// // 3 - отримай елемент class="list" і виведи його в консоль;
// const element = document.querySelector('.list')
// // console.log(element)

// // 4 - отримай всі елементи з атрибутом data-topic і виведи їх в консоль;
// const allTopics = document.querySelectorAll('[data-topic]');
// // console.log(allTopics);

// // 5 - отримай перший елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;
// const firstTopic = allTopics[0];
// // const firstTopic = document.querySelector('[data-topic]');
// // console.log(firstTopic);

// // 6 - отримай останній елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;
// const lastTopic = allTopics[allTopics.length - 1];
// // console.log(lastTopic)

// // 7 - який елемент є сусідом для h1? Знайти і виведи його в консоль;

// const header = document.querySelector('h1');
// const neighbor = header.nextElementSibling;
// // console.log(neighbor);

// // 8 - по тегу h3 знайти всі заголовки та виведи їх у консоль;

// const h3Elem = document.querySelectorAll('h3')
// // console.log(h3Elem)

// const allH3 = [...h3Elem].map(el => el.textContent)
// // console.log(allH3)

// // const allH3 = []
// //   h3Elem.forEach(el => {
// //   if (el.textContent.length > 15) {
// //     allH3.push(el)
// //   }
// // })
// // console.log(allH3)


// // const allH3 = [...h3Elem].filter(el => el.textContent.length > 15)
// // console.log(allH3)



// // 9 - для кожного елмента h3 додай class="active", який змінить колір заголовка на червоний колір


// // const newClass = [...h3Elem].map(el => {
// //   el.classList.add('active'); 
// //   return el;
// // });
// // console.log(newClass);

// // const newClass = h3Elem.forEach(el => el.classList.add('active'));



// // 10 - знайти елемент li який має атрибут data-topic з значенням "navigation"
// // і виведи його в консоль;

// const liElem = document.querySelectorAll('li')
// // console.log(liElem)
// const liAtr = [...liElem].find(el => el.dataset.topic === 'navigation');
// // console.log(liAtr)

// // const navigationLi = document.querySelector('li[data-topic="navigation"]');
// // // console.log(navigationLi);

// // 11 - додай для знайденого елемента data-topic="navigation" атрибут style 
// // і зроби його backgroundColor жовтим

// liAtr.style.backgroundColor = 'yellow';



// // 12 - у елемента data-topic="navigation" знайди елемент р
// // і зміни його текст на "Я змінив тут текст!".

// const pElem = liAtr.querySelector('p');

// pElem.textContent = 'Я змінив тут текст!'


// // 13 - створи const currentTopic = "manipulation";
// // після цього знайди елемент у якогоо атрибут data-topic має значення,
// // яке зберігається у змінній currentTopic і виведи його в консоль;

// const currentTopic = "manipulation";

// const currentElem = document.querySelector(`[data-topic = '${currentTopic}']`);
// // console.log(currentElem)


// // 14 - додай до знайденого елемента атрибут style і зроби його backgroundColor блакитним;

// currentElem.style.backgroundColor = 'lightblue'


// // 15 - знайти в документі заголовок, який має class="completed" і виведи його в консоль;

// const title = document.querySelector('.completed')
// // console.log(title)

// 16 - видали елемент li в якому знаходиться заголовок, який має class="completed"
// 17 - після заголовка h1 (перед списком) додай новий елемент p і задай йому наступний текст: "Об'єктна модель документа (Document Object Model)"
// 18 - додай новий елемент списку у кінець списка, його заголовок це - "Властивість innerHTML" а опис (р) - "Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу". тобто, потрібно створити елемент LI потім наповнити H3 та P і готову LI закинути у кінець списку
// 19 - зроби це саме, але використовуй шаблонні рядки та метод insertAdjacentHTML()
// 20 - очисти список
// bodyEl.innerHTML = '';




// Створіть контейнер div (з класом number-container) в HTML-документі
// та динамічно створіть 100 блоків (з класом number) наповнивши їх рандомними
// числами від 1 до 100 і додайте їх до контейнера div(numberContainer).
// Парні числа повинні мати зелений фон (додати клас even),
// Непарні числа - жовтий фон (додати клас odd).

// const randomNumber = () => Math.floor(Math.random() * 100) + 1;
// // console.log(randomNumber())

// const bodyEl = document.querySelector('body');
// console.log(bodyEl)

// const divMarkup = bodyEl.insertAdjacentHTML('afterbegin', '<div class="number-container"></div>');
// // console.log(divMarkup)

// // const divMarkup = bodyEl.innerHTML = '<div class="number-container"></div>';
// // console.log(divMarkup)


// const divEl = document.querySelector('.number-container');
// console.log(divEl);


// const markup = [];

// for (let i = 1; i <= 100; i++) {
//   // console.log(i)
//   const num = randomNumber();

//   const statusClass = (num % 2 === 0) ? 'even' : 'odd';

//   markup.push(`<div class="number ${statusClass}">${num}</div>`);
// }

// divEl.innerHTML = markup.join('')
  
// const currentNum = divEl.addEventListener('click', (e) => {
//   if (e.target === e.currentTarget) {
//     return;
//   }
//   console.log(e.target)
// })




// Задача 3
// const formEl = document.querySelector(".js-contact-form");

// formEl.addEventListener("submit", onFormSubmit);

// function onFormSubmit(event) {
//   event.preventDefault();

//   const inputValue = event.target.elements.userName.value.trim();

//   if (inputValue === "") {
//     alert("Fill all fields!!!");
//     return;
//   }

//   console.log(inputValue);
//   event.target.reset();
// }

