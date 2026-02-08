let persons = ['rakib', 'sakib', 'nokib', 'mokib', 'akib'];
let sortedPersons = persons.sort();
console.log(sortedPersons);

const numbers = [1, 12, 5, 9, 6, 4, 43, 7, 8];
// const sorted = numbers.sort(function(a, b) {return a - b});
const sorted_dsc = [...numbers].sort(function(a, b) {return b - a});
console.log(sorted_dsc);
console.log(numbers);