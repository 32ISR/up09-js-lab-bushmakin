const grades =[4, 5, 3, 5, 2, 4, 5, 3];
const sum = grades.reduce((acc, grade) => acc + grade, 0);
const average = (sum / grades.length ).toFixed(2);
console.log(average);

const goodGrades = grades
.filter(grade => grade > 3)
.map(grade => `оценка: ${grade}`);
console.log(goodGrades);

const fruits = ["банан", "яблоко", "вишня", "апельсин", "мандарин"];
const sortedFruits = fruits.sort((a, b) => a.localeCompare(b)).join(", ");
console.log(sortedFruits);

const products = [
    { name: "Ноутбук", price: 75000 },
    { name: "Мышь", price: 1500 },
    { name: "Монитор", price: 32000 },
    { name: "Клавиатура", price: 3500 },
    { name: "Наушники", price: 8000 },
];
const cheapProducts = products.filter(product => product.price < 10000);
console.log(cheapProducts);
const productNames = products.map(product => product.name);
console.log(productNames);
const totalCost = products.reduce((total, product) => total + product.price, 0);
console.log(totalCost);
const numbers = [12, 45, 7, 33, 18];
console.log(numbers.some(num => num > 40));
console.log(numbers.every(num => num > 5));


