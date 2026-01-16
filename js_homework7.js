
console.log("Task1:");
//ДЗ 10.2. Без А

const names = "Happiness, Time, Task, Wonderful, Joyful, Apple"; 
const pattern1 = /\b[^Aa,]{6,}\b/g;
const matches = names.match(pattern1);
console.log("Result:", matches);

console.log("======================");


console.log("Task2:");
// ДЗ 10.1. Параноя

var arr = [
    {
        userName:"Test",
        lastName:"Test",
        email:"test.test@gmail.com"
    },
    {
        userName:"Dmitro",
        lastName:"Porohov",
        email:"dmitro.porohov@yahoo.com"
    },
    {
        userName:"Andrii",
        lastName:"",
        email:"andrii@mail.ru" // Нам такі не підходять
    },
];


const valid_emails = []; // пустий масив
const pattern2 = /(((([A-z]|[0-9]){1,})|(([A-z]|[0-9]){1,}\.([A-z]|[0-9]){1,}))@(gmail.com|yahoo.com))/i;

for (const user of arr) {
  console.log("Check:", user.email);
  if (pattern2.test(user.email)) {   // перевірка імейлів
    console.log("Found", user.email);
    valid_emails.push(user.email);        // якщо нашло то добавляє в масив
  }
}

console.log("Result: valid_emails:", valid_emails);

