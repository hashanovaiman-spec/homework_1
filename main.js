
//Задание 1
const word = 'Довод'; // или Сантимент 

const normalizedWord = word.toLowerCase();
const reversedWord = normalizedWord.split('').reverse().join('');

if (normalizedWord === reversedWord) {
  console.log(`Слово ${word} является палиндромом`);
} else {
  console.log(`Слово ${word} не является палиндромом`);
}

//Задание 2
const arr = [1, 2, 3, 1, 5, 4, 2, 3, 5, 'they', 'don\'t', 'know', 'that', 'we', 'know', 'that', 'they', 'know' ];
const newArray = [];
for (let elem of arr) {
  if (!newArray.includes(elem)) {
    newArray.push(elem);
  }
}

console.log(newArray.join(', '));

//Задание 3
const userNumber = Number(prompt('Введите любое число'));

const arr1 = [];

for (let i = 0; i <= userNumber; i = i+1) {
  arr1.push(i);
}

console.log(arr1);
// Задание 4
const field = ['x o x', 'o x o', 'x o x'];

for (let row of field) {
  console.log(row);
}

//Задание 5

 const obj = {
        some: 'some',
        dom: 'text',
        arr: [1, 2, 3, 4, 5],
        tom: 'there'
    };
 const arrValues = []
for (let key in obj) {
  if (Array.isArray(obj[key])) {
    for (let elem of obj[key]) {
      arrValues.push(elem);
    }
  } else {
    arrValues.push(obj[key]);
  }
}

console.log(arrValues);