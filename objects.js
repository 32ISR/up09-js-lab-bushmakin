const book = {
  title: "Мастер и Маргарита",
  author: "Булгаков М.А.",
  year: 1967,
  pages: 480,
  available: true,
  info() {
    return `${this.title}, ${this.author}, ${this.year} г., ${this.pages} стр.`;
  }
};
console.log(book.info()); // "Мастер и Маргарита, Булгаков М.А., 1967 г., 480 стр."


const { title, author, rating = 0 } = book;
console.log(title, author, rating); // "Мастер и Маргарита" "Булгаков М.А." 0


const students = [
  { name: "Анна", grade: 4.8, passed: true },
  { name: "Борис", grade: 2.9, passed: false },
  { name: "Вера", grade: 3.5, passed: true },
  { name: "Григорий", grade: 4.1, passed: true },
  { name: "Дарья", grade: 2.5, passed: false }
];


const passedNames = students
  .filter(student => student.passed)
  .map(student => student.name);
console.log(passedNames); // ["Анна", "Вера", "Григорий"]


const topStudent = students.find(student => student.grade > 4.5);
console.log(topStudent); // { name: "Анна", grade: 4.8, passed: true }


const averageGrade = students.reduce((sum, student) => sum + student.grade, 0) / students.length;
console.log(averageGrade.toFixed(2)); // "3.56"


function mergeUsers(user1, user2) {
  return { ...user1, ...user2 };
}

const u1 = { name: "Иван", age: 20, city: "Казань" };
const u2 = { name: "Иван Петров", email: "ivan@mail.ru", city: "Москва" };
console.log(mergeUsers(u1, u2));
// { name: "Иван Петров", age: 20, city: "Москва", email: "ivan@mail.ru" }


function countByField(arr, field) {
  return arr.reduce((counts, item) => {
    const key = item[field];
    counts[key] = (counts[key] || 0) + 1;
    return counts;
  }, {});
}

console.log(countByField(students, "passed")); // { true: 3, false: 2 }