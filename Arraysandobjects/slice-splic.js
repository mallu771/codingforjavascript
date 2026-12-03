//slice() vs splice()
//slice() does not mutate the original array.
//splice() mutates the original array

const numbers = [10, 20, 30, 40, 50];

const copied = numbers.slice(1, 3);

console.log(copied);  // [20, 30]
console.log(numbers); // Original unchanged

const numbers2 = [10, 20, 30, 40, 50];

const removed = numbers2.splice(1, 2);

console.log(removed);  // [20, 30]
console.log(numbers2); // [10, 40, 50]