//What is the output?
console.log(typeof null);
console.log(typeof []);
console.log(typeof {});
console.log(typeof NaN);
console.log(Array.isArray([]));
console.log(1 + "2" + 3);
console.log(1 + 2 + "3");
console.log("5" - 2);
console.log("5" + 2);
console.log(5 - 2 + "1");
//JavaScript performs coercion depending on the operator and operand types.

console.log([] == false);
//console.log([] === false);
console.log(0 == false);
console.log(0 === false);

console.log(a); //undefined

var a = 10; //Because var declarations are hoisted and initialized with undefined.

//console.log(b); //ReferenceError

//let b = 10; //let and const declarations are hoisted but remain inaccessible 
//during the temporal dead zone (TDZ).


// console.log("Start");

// setTimeout(() => {
//   console.log("Timeout");
// }, 0);

// Promise.resolve().then(() => {
//   console.log("Promise");
// });

// console.log("End");
//Explanation:
//1. Synchronous code runs first.
//2. Promise callbacks (microtasks) run after synchronous code.
//3. setTimeout callbacks (macrotasks/tasks) execute afterward.

//JavaScript event loop execution order
// 1. Execute synchronous code on the call stack.
// 2. Drain the microtask queue (Promise callbacks, queueMicrotask).
// 3. Execute the next task (such as a timer callback).
// 4. Repeat the cycle.

const obj1 = { value: 10 };
const obj2 = obj1;
const copy = structuredClone(obj1)
obj2.value = 20;
const obj3 = copy.value = 30;
console.log(obj3)
console.log(obj1.value); //Both variables reference the same object.

console.log("5" == 5);
console.log("5" === 5);

const numbers = [1, 2, 3];

const result = numbers.map(num => num * 2);

console.log(numbers);
console.log(result);//map() returns a new array and doesn't modify the original array.